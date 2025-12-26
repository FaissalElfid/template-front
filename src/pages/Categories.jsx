import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

function Categories() {
  const categories = [
    {
      id: 1,
      name: 'Electronics',
      description: 'Latest gadgets and tech accessories',
      icon: '📱',
      itemCount: 245,
    },
    {
      id: 2,
      name: 'Clothing',
      description: 'Fashion and apparel for everyone',
      icon: '👕',
      itemCount: 189,
    },
    {
      id: 3,
      name: 'Home & Garden',
      description: 'Everything for your home and outdoor space',
      icon: '🏡',
      itemCount: 312,
    },
    {
      id: 4,
      name: 'Sports & Fitness',
      description: 'Gear up for your active lifestyle',
      icon: '⚽',
      itemCount: 156,
    },
    {
      id: 5,
      name: 'Books & Media',
      description: 'Read, watch, and listen to great content',
      icon: '📚',
      itemCount: 428,
    },
    {
      id: 6,
      name: 'Toys & Games',
      description: 'Fun for all ages',
      icon: '🎮',
      itemCount: 197,
    },
  ];

  return (
    <div className="container mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">Categories</h1>
        <p className="text-lg text-muted-foreground">
          Explore our wide range of product categories
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category) => (
          <Card
            key={category.id}
            className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer"
          >
            <CardHeader>
              <div className="flex items-start justify-between mb-4">
                <div className="text-5xl">{category.icon}</div>
                <span className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-sm font-medium">
                  {category.itemCount} items
                </span>
              </div>
              <CardTitle className="text-2xl group-hover:text-primary transition-colors">
                {category.name}
              </CardTitle>
              <CardDescription className="text-base">
                {category.description}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="ghost" className="w-full group-hover:translate-x-2 transition-transform duration-300">
                Browse category
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default Categories;
