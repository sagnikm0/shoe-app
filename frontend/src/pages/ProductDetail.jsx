import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useToast } from '@/hooks/use-toast'
import { ShoppingCart, Heart, Star, ChevronLeft } from 'lucide-react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL
const API = `${BACKEND_URL}/api`

export default function ProductDetail() {
  const { id } = useParams()
  const { toast } = useToast()
  const [shoe, setShoe] = useState(null)
  const [selectedSize, setSelectedSize] = useState('')
  const [selectedColor, setSelectedColor] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchShoe()
  }, [id])

  const fetchShoe = async () => {
    try {
      const response = await axios.get(`${API}/shoes/${id}`)
      setShoe(response.data)
      if (response.data.sizes && response.data.sizes.length > 0) {
        setSelectedSize(response.data.sizes[0].toString())
      }
      if (response.data.colors && response.data.colors.length > 0) {
        setSelectedColor(response.data.colors[0])
      }
      setLoading(false)
    } catch (error) {
      console.error('Error fetching shoe:', error)
      toast({
        title: 'Error',
        description: 'Failed to load product details',
        variant: 'destructive'
      })
      setLoading(false)
    }
  }

  const addToCart = async () => {
    if (!selectedSize) {
      toast({
        title: 'Select Size',
        description: 'Please select a size before adding to cart',
        variant: 'destructive'
      })
      return
    }

    try {
      await axios.post(`${API}/cart`, {
        shoe_id: shoe.id,
        size: parseFloat(selectedSize),
        color: selectedColor,
        quantity: quantity,
        user_id: 'guest-user' // In production, use actual user ID
      })
      
      toast({
        title: 'Added to Cart',
        description: `${shoe.name} has been added to your cart`
      })
    } catch (error) {
      console.error('Error adding to cart:', error)
      toast({
        title: 'Error',
        description: 'Failed to add item to cart',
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

  if (!shoe) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Product not found</h2>
          <Link to="/shop">
            <Button>Back to Shop</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-6 py-8">
        {/* Back Button */}
        <Link to="/shop">
          <Button variant="ghost" className="mb-6">
            <ChevronLeft className="mr-2 h-4 w-4" />
            Back to Shop
          </Button>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div>
            <Card className="overflow-hidden border-2">
              <CardContent className="p-0">
                <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                  {shoe.images && shoe.images[0] ? (
                    <img src={shoe.images[0]} alt={shoe.name} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-[200px]">👟</span>
                  )}
                </div>
              </CardContent>
            </Card>
            
            {/* Thumbnail Images */}
            {shoe.images && shoe.images.length > 1 && (
              <div className="grid grid-cols-4 gap-4 mt-4">
                {shoe.images.slice(1, 5).map((img, idx) => (
                  <Card key={idx} className="cursor-pointer hover:border-black border-2 transition-all">
                    <CardContent className="p-0">
                      <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                        <img src={img} alt={`${shoe.name} ${idx + 1}`} className="w-full h-full object-cover" />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div>
            <div className="mb-4">
              <Badge className="bg-black text-white mb-2">{shoe.category}</Badge>
              {shoe.featured && <Badge className="ml-2 bg-blue-600 text-white">Featured</Badge>}
            </div>
            
            <h1 className="text-4xl font-black mb-2">{shoe.name}</h1>
            <p className="text-xl text-gray-600 font-semibold mb-6">{shoe.brand}</p>
            
            <div className="flex items-center gap-4 mb-6">
              <span className="text-4xl font-black">${shoe.price}</span>
              {shoe.rating > 0 && (
                <div className="flex items-center gap-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-5 w-5 ${i < Math.floor(shoe.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600">({shoe.reviews_count} reviews)</span>
                </div>
              )}
            </div>

            <p className="text-gray-700 mb-8 leading-relaxed">{shoe.description}</p>

            {/* Size Selection */}
            <div className="mb-6">
              <label className="block text-sm font-bold mb-3">SELECT SIZE</label>
              <div className="grid grid-cols-5 gap-2">
                {shoe.sizes && shoe.sizes.map((size) => (
                  <Button
                    key={size}
                    variant={selectedSize === size.toString() ? 'default' : 'outline'}
                    onClick={() => setSelectedSize(size.toString())}
                    className={`h-12 ${selectedSize === size.toString() ? 'bg-black hover:bg-gray-800' : ''}`}
                  >
                    {size}
                  </Button>
                ))}
              </div>
            </div>

            {/* Color Selection */}
            {shoe.colors && shoe.colors.length > 0 && (
              <div className="mb-6">
                <label className="block text-sm font-bold mb-3">SELECT COLOR</label>
                <div className="flex gap-2">
                  {shoe.colors.map((color) => (
                    <Button
                      key={color}
                      variant={selectedColor === color ? 'default' : 'outline'}
                      onClick={() => setSelectedColor(color)}
                      className={selectedColor === color ? 'bg-black hover:bg-gray-800' : ''}
                    >
                      {color}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="mb-8">
              <label className="block text-sm font-bold mb-3">QUANTITY</label>
              <Select value={quantity.toString()} onValueChange={(val) => setQuantity(parseInt(val))}>
                <SelectTrigger className="w-24">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {[1, 2, 3, 4, 5].map((num) => (
                    <SelectItem key={num} value={num.toString()}>{num}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 mb-8">
              <Button
                size="lg"
                className="flex-1 bg-black hover:bg-gray-800 font-bold h-14 text-lg"
                onClick={addToCart}
                disabled={shoe.stock === 0}
              >
                <ShoppingCart className="mr-2 h-5 w-5" />
                {shoe.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-6 border-2 hover:border-black">
                <Heart className="h-5 w-5" />
              </Button>
            </div>

            {/* Product Details */}
            <Card className="border-2">
              <CardContent className="p-6">
                <h3 className="font-bold mb-4">PRODUCT DETAILS</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Brand:</span>
                    <span className="font-semibold">{shoe.brand}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Category:</span>
                    <span className="font-semibold capitalize">{shoe.category}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Stock:</span>
                    <span className="font-semibold">{shoe.stock > 0 ? `${shoe.stock} available` : 'Out of stock'}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}