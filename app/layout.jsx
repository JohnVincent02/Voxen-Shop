import './globals.css';
import Navbar from './components/Navbar';
import { CartProvider } from './context/CartContext';

export const metadata = { title: 'Mini E-Commerce' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-100 min-h-screen">
        <CartProvider>
          <Navbar />
          <main className="max-w-6xl mx-auto p-4">{children}</main>
        </CartProvider>
      </body>
    </html>
  );
}
