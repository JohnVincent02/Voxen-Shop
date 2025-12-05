'use client';
import Link from 'next/link';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { cartCount } = useCart();
  return (
    <nav className="p-4 shadow bg-white">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Link href="/" className="text-xl font-bold">VOXEN SHOP</Link>
        <div className="flex items-center gap-6">
          <Link href="/">Home</Link>
          <div className="relative">
            <span className="text-2xl">🛒</span>
            <span className="absolute -top-2 -right-3 bg-red-500 text-white rounded-full px-2 text-xs">{cartCount}</span>
          </div>
        </div>
      </div>
    </nav>
  );
}
