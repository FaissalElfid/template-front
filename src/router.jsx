import { createRouter, createRoute, createRootRoute, Outlet, Link } from '@tanstack/react-router';
import Products from './pages/Products';
import Categories from './pages/Categories';

const rootRoute = createRootRoute({
  component: () => (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <nav className="bg-white shadow-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-8">
              <div className="flex-shrink-0">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  My App
                </h1>
              </div>
              <div className="flex space-x-4">
                <Link
                  to="/products"
                  className="px-4 py-2 rounded-lg text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-all duration-200 font-medium"
                >
                  Products
                </Link>
                <Link
                  to="/categories"
                  className="px-4 py-2 rounded-lg text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-all duration-200 font-medium"
                >
                  Categories
                </Link>
              </div>
            </div>
          </div>
        </div>
      </nav>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </div>
    </div>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: () => (
    <div className="text-center py-16">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-5xl font-bold text-gray-900 mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Welcome!
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Select a page from the navigation above to get started.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
          <Link
            to="/products"
            className="block p-8 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
          >
            <div className="text-4xl mb-4">📦</div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-2">Products</h3>
            <p className="text-gray-600">Browse our product catalog</p>
          </Link>
          <Link
            to="/categories"
            className="block p-8 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
          >
            <div className="text-4xl mb-4">🏷️</div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-2">Categories</h3>
            <p className="text-gray-600">Explore product categories</p>
          </Link>
        </div>
      </div>
    </div>
  ),
});

const productsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/products',
  component: Products,
});

const categoriesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/categories',
  component: Categories,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  productsRoute,
  categoriesRoute,
]);

export const router = createRouter({ routeTree });
