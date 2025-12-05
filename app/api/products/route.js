export async function GET() {
  const products = [
    {
      id: 1,
      title: 'Wireless Headphone',
      price: 2500,
      description: 'High-quality sound with noise cancellation.',
      image: '/images/product1.jpg',
    },
    {
      id: 2,
      title: 'Smart Watch',
      price: 3500,
      description: 'Track health stats and notifications.',
      image: '/images/product2.jpg',
    },
    {
      id: 3,
      title: 'Gaming Mouse',
      price: 1500,
      description: 'RGB lighting with high DPI control.',
      image: '/images/product3.jpg',
    },
  ];
  return Response.json(products);
}
