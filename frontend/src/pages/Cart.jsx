import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { useToast } from '@/hooks/use-toast'
import { Trash2, ShoppingBag, ChevronLeft } from 'lucide-react'

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL
const API = `${BACKEND_URL}/api`
const USER_ID = 'guest-user' // In production, use actual user ID

export default function Cart() {
  const { toast } = useToast()
  const [cartItems, setCartItems] = useState([])
  const [shoes, setShoes] = useState({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchCart()
  }, [])

  const fetchCart = async () => {
    try {
      const response = await axios.get(`${API}/cart/${USER_ID}`)
      setCartItems(response.data)
      
      // Fetch shoe details for each cart item
      const shoeIds = [...new Set(response.data.map(item => item.shoe_id))]
      const shoePromises = shoeIds.map(id => axios.get(`${API}/shoes/${id}`))
      const shoeResponses = await Promise.all(shoePromises)
      
      const shoesMap = {}
      shoeResponses.forEach(res => {
        shoesMap[res.data.id] = res.data
      })
      setShoes(shoesMap)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching cart:', error)
      setLoading(false)
    }
  }

  const removeFromCart = async (itemId) => {
    try {
      await axios.delete(`${API}/cart/${itemId}`)
      setCartItems(cartItems.filter(item => item.id !== itemId))
      toast({
        title: 'Removed from Cart',
        description: 'Item has been removed from your cart'
      })
    } catch (error) {
      console.error('Error removing from cart:', error)
      toast({
        title: 'Error',
        description: 'Failed to remove item from cart',
        variant: 'destructive'
      })
    }
  }

  const clearCart = async () => {
    try {
      await axios.delete(`${API}/cart/user/${USER_ID}`)
      setCartItems([])
      toast({
        title: 'Cart Cleared',
        description: 'All items have been removed from your cart'
      })
    } catch (error) {
      console.error('Error clearing cart:', error)
    }
  }

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => {
      const shoe = shoes[item.shoe_id]
      return total + (shoe ? shoe.price * item.quantity : 0)
    }, 0).toFixed(2)
  }

  const handleCheckout = async () => {
    if (cartItems.length === 0) return

    try {
      const orderItems = cartItems.map(item => ({
        shoe_id: item.shoe_id,
        size: item.size,
        color: item.color,
        quantity: item.quantity,
        price: shoes[item.shoe_id]?.price || 0
      }))

      await axios.post(`${API}/orders`, {
        user_id: USER_ID,
        items: orderItems,
        total: parseFloat(calculateTotal())
      })

      await clearCart()
      toast({
        title: 'Order Placed!',
        description: 'Your order has been successfully placed'
      })
    } catch (error) {
      console.error('Error placing order:', error)
      toast({
        title: 'Error',
        description: 'Failed to place order',
        variant: 'destructive'
      })
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-2xl font-bold">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link to="/shop">
            <Button variant="ghost" className="mb-4">
              <ChevronLeft className="mr-2 h-4 w-4" />
              Continue Shopping
            </Button>
          </Link>
          <h1 className="text-4xl font-black mb-2">SHOPPING CART</h1>
          <p className="text-gray-600">{cartItems.length} items in your cart</p>
        </div>

        {cartItems.length === 0 ? (
          <div className="text-center py-20">
            <ShoppingBag className="h-24 w-24 mx-auto text-gray-300 mb-4" />
            <h2 className="text-2xl font-bold mb-2">Your cart is empty</h2>
            <p className="text-gray-600 mb-6">Add some awesome shoes to get started!</p>
            <Link to="/shop">
              <Button size="lg" className="bg-black hover:bg-gray-800 font-bold">
                Shop Now
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => {
                const shoe = shoes[item.shoe_id]
                if (!shoe) return null

                return (
                  <Card key={item.id} className="border-2">
                    <CardContent className="p-6">
                      <div className="flex gap-6">
                        {/* Image */}
                        <div className="w-32 h-32 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center flex-shrink-0">
                          {shoe.images && shoe.images[0] ? (
                            <img src={shoe.images[0]} alt={shoe.name} className="w-full h-full object-cover rounded-lg" />
                          ) : (
                            <span className="text-5xl">👟</span>
                          )}
                        </div>

                        {/* Details */}
                        <div className="flex-1">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <p className="text-sm text-gray-500 font-semibold uppercase">{shoe.brand}</p>
                              <h3 className="text-xl font-bold">{shoe.name}</h3>
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeFromCart(item.id)}
                              className="text-red-500 hover:text-red-700 hover:bg-red-50"
                            >
                              <Trash2 className="h-5 w-5" />
                            </Button>
                          </div>
                          
                          <div className="space-y-1 mb-4">
                            <p className="text-sm text-gray-600">Size: <span className="font-semibold">{item.size}</span></p>
                            <p className="text-sm text-gray-600">Color: <span className="font-semibold">{item.color}</span></p>
                            <p className="text-sm text-gray-600">Quantity: <span className="font-semibold">{item.quantity}</span></p>
                          </div>

                          <div className="flex justify-between items-center">
                            <span className="text-2xl font-black">${(shoe.price * item.quantity).toFixed(2)}</span>
                            <span className="text-sm text-gray-500">${shoe.price} each</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}

              <Button
                variant="outline"
                onClick={clearCart}
                className="w-full border-2 hover:border-red-500 hover:text-red-500"
              >
                Clear Cart
              </Button>
            </div>

            {/* Order Summary */}
            <div>
              <Card className="border-2 sticky top-8">
                <CardContent className="p-6">
                  <h2 className="text-2xl font-black mb-6">ORDER SUMMARY</h2>
                  
                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Subtotal</span>
                      <span className="font-semibold">${calculateTotal()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Shipping</span>
                      <span className="font-semibold text-green-600">FREE</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Tax</span>
                      <span className="font-semibold">${(calculateTotal() * 0.08).toFixed(2)}</span>
                    </div>
                    <div className="border-t pt-4">
                      <div className="flex justify-between items-center">
                        <span className="text-xl font-bold">Total</span>
                        <span className="text-3xl font-black">${(parseFloat(calculateTotal()) * 1.08).toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  <Button
                    size="lg"
                    className="w-full bg-black hover:bg-gray-800 font-bold h-14 text-lg mb-4"
                    onClick={handleCheckout}
                  >
                    Checkout
                  </Button>

                  <div className="text-center text-sm text-gray-500">
                    <p>Free shipping on all orders</p>
                    <p className="mt-1">30-day return policy</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}