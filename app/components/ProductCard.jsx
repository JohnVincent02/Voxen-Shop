import Link from 'next/link';

export default function ProductCard({ product }) {
  return (
    <div className="bg-white rounded shadow p-4">
      <img src={product.image} alt={product.title} className="w-full h-40 object-cover rounded" />
      <h2 className="font-semibold mt-3">{product.title}</h2>
      <p className="text-gray-600">₹{product.price}</p>
      <Link href={`/product/${product.id}`} className="mt-3 inline-block bg-blue-600 text-white px-4 py-2 rounded">View Details</Link>
    </div>
  );
}
