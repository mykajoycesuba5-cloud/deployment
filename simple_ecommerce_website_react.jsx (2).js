export default function EcommerceWebsite() {
  const products = [
    {
      id: 1,
      name: 'Wireless Headphones',
      price: '$59',
      image: 'https://images.unsplash.com/photo-1518444065439-e933c06ce9cd?q=80&w=600&auto=format&fit=crop',
    },
    {
      id: 2,
      name: 'Smart Watch',
      price: '$89',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=600&auto=format&fit=crop',
    },
    {
      id: 3,
      name: 'Sneakers',
      price: '$120',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600&auto=format&fit=crop',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">ShopEasy</h1>
          <nav className="space-x-6 text-sm font-medium">
            <a href="#home" className="hover:text-blue-500">Home</a>
            <a href="#products" className="hover:text-blue-500">Products</a>
            <a href="#contact" className="hover:text-blue-500">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-24"
      >
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-5xl font-bold mb-4">Simple E-Commerce Store</h2>
          <p className="text-lg mb-8">
            Discover stylish and affordable products for everyday life.
          </p>
          <button className="bg-white text-blue-600 px-6 py-3 rounded-2xl font-semibold shadow hover:scale-105 transition-transform">
            Shop Now
          </button>
        </div>
      </section>

      {/* Products */}
      <section id="products" className="max-w-6xl mx-auto px-6 py-16">
        <h3 className="text-3xl font-bold text-center mb-10">Featured Products</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl shadow hover:shadow-xl transition overflow-hidden"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-64 object-cover"
              />

              <div className="p-5">
                <h4 className="text-xl font-semibold mb-2">{product.name}</h4>
                <p className="text-gray-600 mb-4">{product.price}</p>

                <button className="w-full bg-blue-600 text-white py-2 rounded-xl hover:bg-blue-700 transition">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-white border-t mt-12">
        <div className="max-w-6xl mx-auto px-6 py-6 text-center text-sm text-gray-500">
          © 2026 ShopEasy. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
