import React from 'react'

const Page = () => {
  const products = [
    { id: 1, name: 'Product 1', price: '$10' },
    { id: 2, name: 'Product 2', price: '$20' },
    { id: 3, name: 'Product 3', price: '$30' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <header className="p-5 flex items-center justify-between bg-white shadow">
        <h1 className="font-extrabold text-2xl">VoltBuy</h1>
        <nav className="hidden md:flex gap-6 text-gray-600">
          <a href="#">Home</a>
          <a href="#">New</a>
          <a href="#">Brands</a>
        </nav>
      </header>

      <main className="flex-1 p-6">
        <h2 className="text-3xl font-semibold mb-4">Top Picks</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map(p => (
            <div key={p.id} className="bg-white rounded-lg shadow p-4">
              <div className="h-40 bg-gray-200 rounded-md mb-4 flex items-center justify-center">Image</div>
              <h3 className="font-bold">{p.name}</h3>
              <p className="text-gray-500">{p.price}</p>
              <div className="mt-4 flex gap-3">
                <button className="flex-1 border py-2 rounded">View</button>
                <button className="bg-green-600 text-white px-4 py-2 rounded">Buy</button>
              </div>
            </div>
          ))}
        </div>
      </main>

      <footer className="bg-white text-center p-4 border-t">Made with ♥ by VoltBuy</footer>
    </div>
  )
}

export default Page
