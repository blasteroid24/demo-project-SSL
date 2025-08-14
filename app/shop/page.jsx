// src/app/shop/page.jsx

import Image from "next/image";

const products = [
  {
    id: 1,
    name: "RGB Gaming Keyboard",
    description: "Mechanical keyboard with customizable RGB backlighting.",
    price: "$79.99",
    image: "/keyboard.jpeg",
  },
  {
    id: 2,
    name: "Pro Gaming Mouse",
    description: "Ultra-lightweight mouse with 6 programmable buttons.",
    price: "$59.99",
    image: "/mousejpeg.jpeg",
  },
  {
    id: 3,
    name: "4K Curved Gaming Monitor",
    description: "32-inch 144Hz curved display for immersive gameplay.",
    price: "$399.99",
    image: "/monitor.jpeg",
  },
  {
    id: 4,
    name: "Gaming Headset",
    description: "Noise-cancelling mic and surround sound audio.",
    price: "$99.99",
    image: "/headset.jpeg",
  },
  {
    id: 5,
    name: "Custom Gaming PC Build",
    description: "RTX 4070 Ti, Ryzen 7, liquid cooling — ready for battle.",
    price: "$1,499.99",
    image: "/gamingpc.jpg",
  },
];

export default function ShopPage() {
  return (
    <div className="min-h-screen bg-gray-900 text-white py-12 px-6">
      <h1 className="text-4xl font-bold mb-10 text-center">Gaming Store</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:scale-105 transition-transform"
          >
            <Image
              src={product.image}
              alt={product.name}
              width={500}
              height={300}
              className="w-full h-48 object-cover"
            />
            <div className="p-5">
              <h2 className="text-2xl font-semibold">{product.name}</h2>
              <p className="text-gray-400 text-sm mt-2">{product.description}</p>
              <p className="text-xl font-bold mt-4">{product.price}</p>
              <button className="mt-5 w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg">
                View Product
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
