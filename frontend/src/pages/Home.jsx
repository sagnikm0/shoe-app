import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ChevronRight, ShoppingCart } from 'lucide-react'

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL
const API = `${BACKEND_URL}/api`

export default function Home() {
  const [featuredShoes, setFeaturedShoes] = useState([])
  const [categories] = useState(['running', 'basketball', 'lifestyle', 'training'])

  useEffect(() => {
    fetchFeaturedShoes()
  }, [])

  const fetchFeaturedShoes = async () => {
    try {
      const response = await axios.get(`${API}/shoes?featured=true`)
      setFeaturedShoes(response.data)
    } catch (error) {
      console.error('Error fetching featured shoes:', error)
    }
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[600px] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE2YzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00em0wIDI0YzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00ek0xMiAxNmMwLTIuMjEgMS43OS00IDQtNHM0IDEuNzkgNCA0LTEuNzkgNC00IDQtNC0xLjc5LTQtNHptMCAyNGMwLTIuMjEgMS43OS00IDQtNHM0IDEuNzkgNCA0LTEuNzkgNC00IDQtNC0xLjc5LTQtNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-40"></div>
        <div className="container mx-auto px-6 h-full flex items-center relative z-10">
          <div className="max-w-2xl">
            <Badge className="mb-4 bg-white text-black hover:bg-gray-100">New Arrivals</Badge>
            <h1 className="text-6xl font-black text-white mb-6 leading-tight">
              STEP INTO
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                GREATNESS
              </span>
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Discover the latest collection of premium athletic footwear designed for champions.
            </p>
            <div className="flex gap-4">
              <Link to="/shop">
                <Button size="lg" className="bg-white text-black hover:bg-gray-100 font-bold">
                  Shop Now
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/shop">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-black font-bold">
                  Explore Collection
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-black mb-8 text-center">SHOP BY CATEGORY</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category) => (
              <Link key={category} to={`/shop?category=${category}`}>
                <Card className="group cursor-pointer hover:shadow-xl transition-all duration-300 overflow-hidden border-2 hover:border-black">
                  <CardContent className="p-0">
                    <div className="h-48 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                      <span className="text-6xl">👟</span>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold uppercase tracking-wide group-hover:text-blue-600 transition-colors">
                        {category}
                      </h3>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-black">FEATURED PRODUCTS</h2>
            <Link to="/shop">
              <Button variant="ghost" className="font-bold">
                View All
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredShoes.slice(0, 4).map((shoe) => (
              <Link key={shoe.id} to={`/product/${shoe.id}`}>
                <Card className="group cursor-pointer hover:shadow-xl transition-all duration-300 border-2 hover:border-black">
                  <CardContent className="p-0">
                    <div className="relative overflow-hidden">
                      <div className="h-64 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                        {shoe.images && shoe.images[0] ? (
                          <img src={shoe.images[0]} alt={shoe.name} className="w-full h-full object-cover" />
                        ) : (
                          <span className="text-8xl">👟</span>
                        )}
                      </div>
                      {shoe.featured && (
                        <Badge className="absolute top-4 right-4 bg-black text-white">Featured</Badge>
                      )}
                    </div>
                    <div className="p-6">
                      <p className="text-sm text-gray-500 font-semibold uppercase tracking-wide mb-1">{shoe.brand}</p>
                      <h3 className="text-lg font-bold mb-2 group-hover:text-blue-600 transition-colors">{shoe.name}</h3>
                      <p className="text-sm text-gray-600 mb-3 line-clamp-2">{shoe.description}</p>
                      <div className="flex justify-between items-center">
                        <span className="text-xl font-black">${shoe.price}</span>
                        <Button size="sm" className="bg-black hover:bg-gray-800">
                          <ShoppingCart className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-black text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-black mb-4">JOIN THE MOVEMENT</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Sign up for exclusive access to new releases, special offers, and more.
          </p>
          <Button size="lg" className="bg-white text-black hover:bg-gray-100 font-bold">
            Sign Up Now
          </Button>
        </div>
      </section>
    </div>
  )
}