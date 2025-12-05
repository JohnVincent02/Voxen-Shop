import ProductCard from './components/ProductCard';

async function getProducts() {
  const res = await fetch('http://localhost:3000/api/products', { cache: 'no-store' });
  return res.json();
}

export default async function Home() {
  const products = await getProducts();

  return (
    <section className="grid gap-6 md:grid-cols-3">
      {products.map(p => (
        <ProductCard key={p.id} product={p} />
      ))}
    </section>
  );
}
