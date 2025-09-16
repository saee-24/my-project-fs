import Product from './Product';

function ProductPanel() {
  const products = [
    { id: 1, name: "Laptop", price: 1000, stock: 5 },
    { id: 2, name: "Smartphone", price: 500, stock: 3 },
    { id: 3, name: "Headphones", price: 100, stock: 0 },
  ];
  return (
    <div>
      <h2>Product Panel</h2>
      {products.map((prod) => (
        <Product
          key={prod.id}
          name={prod.name}
          price={prod.price}
          stock={prod.stock}
        />
      ))}
    </div>
  );
}
