'use client';
import { useEffect, useState } from 'react';
import { useCart } from '../../../context/CartContext';

export default function ProductDetails({ params }) {
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`/api/products/${params.id}`).then(r => r.json()).then(setProduct);
  }, [params.id]);

  if (!product) return <div className="p-6">Loading...</div>;

  return (
    <div className="p-6 md:flex md:gap-8 bg-white rounded shadow">
      <img src={product.image} alt={product.title} className="w-full md:w-96 h-72 object-cover rounded" />
      <div className="mt-4 md:mt-0">
        <h1 className="text-2xl font-bold">{product.title}</h1>
        <p className="text-gray-700 my-2">₹{product.price}</p>
        <p className="text-gray-600 mb-4">{product.description}</p>
        <button onClick={addToCart} className="bg-green-600 text-white px-4 py-2 rounded">Add to Cart</button>
      </div>
    </div>
  );
}
