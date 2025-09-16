function Product({ name, price, brand }) {
  return (
    <div className="product">
      <h3>{name}</h3>
      <p>Price: ${price}</p>
      <p>Brand: ${brand}</p>
    </div>
  );
}

export default Product;
