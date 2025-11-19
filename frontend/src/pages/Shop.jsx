import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import axios from 'axios'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ShoppingCart, Filter } from 'lucide-react'

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL
const API = `${BACKEND_URL}/api`

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [shoes, setShoes] = useState([])
  const [filteredShoes, setFilteredShoes] = useState([])
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all')
  const [sortBy, setSortBy] = useState('featured')
  const categories = ['all', 'running', 'basketball', 'lifestyle', 'training']

  useEffect(() => {
    fetchShoes()
  }, [])

  useEffect(() => {
    filterAndSortShoes()
  }, [shoes, selectedCategory, sortBy])

  const fetchShoes = async () => {
    try {
      const response = await axios.get(`${API}/shoes`)
      setShoes(response.data)
    } catch (error) {
      console.error('Error fetching shoes:', error)
    }
  }

  const filterAndSortShoes = () => {
    let filtered = [...shoes]

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(shoe => shoe.category === selectedCategory)
    }

    // Sort
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price)
        break
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price)
        break
      case 'name':
        filtered.sort((a, b) => a.name.localeCompare(b.name))
        break
      case 'featured':
      default:
        filtered.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
        break
    }

    setFilteredShoes(filtered)
  }

  const handleCategoryChange = (category) => {
    setSelectedCategory(category)
    if (category !== 'all') {
      setSearchParams({ category })
    } else {
      setSearchParams({})
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-6 py-8">
          <h1 className="text-4xl font-black mb-2">ALL SHOES</h1>
          <p className="text-gray-600">Discover our complete collection of premium footwear</p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm border p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
            <div className="flex items-center gap-2">
              <Filter className="h-5 w-5 text-gray-500" />
              <span className="font-bold">Filters:</span>
            </div>
            
            <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
              {/* Category Filter */}
              <div className="flex gap-2 flex-wrap">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? 'default' : 'outline'}
                    onClick={() => handleCategoryChange(category)}
                    className={selectedCategory === category ? 'bg-black hover:bg-gray-800' : ''}
                  >
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </Button>
                ))}
              </div>

              {/* Sort */}
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="featured">Featured</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="name">Name</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing <span className="font-bold">{filteredShoes.length}</span> products
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredShoes.map((shoe) => (
            <Link key={shoe.id} to={`/product/${shoe.id}`}>
              <Card className="group cursor-pointer hover:shadow-xl transition-all duration-300 border-2 hover:border-black h-full">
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
                    {shoe.stock === 0 && (
                      <Badge className="absolute top-4 left-4 bg-red-500 text-white">Out of Stock</Badge>
                    )}
                  </div>
                  <div className="p-6">
                    <p className="text-sm text-gray-500 font-semibold uppercase tracking-wide mb-1">{shoe.brand}</p>
                    <h3 className="text-lg font-bold mb-2 group-hover:text-blue-600 transition-colors line-clamp-1">{shoe.name}</h3>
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

        {filteredShoes.length === 0 && (
          <div className="text-center py-20">
            <p className="text-2xl font-bold text-gray-400">No products found</p>
            <p className="text-gray-500 mt-2">Try adjusting your filters</p>
          </div>
        )}
      </div>
    </div>
  )
}