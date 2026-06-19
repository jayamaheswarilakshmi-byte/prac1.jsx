function App() {
  const products = [
    { id: 1, name: "Laptop", stock: true },
    { id: 2, name: "Mobile", stock: false },
    { id: 3, name: "Headphones", stock: true }
  ];

  const filteredProduct = products.filter(
    (product) => product.id === 2
  );

  return (
    <div>
      <h1>Filtered Product</h1>

      {filteredProduct.map((product) => (
        <div key={product.id}>
          <h2>{product.name}</h2>
          <p>{product.stock ? "In Stock" : "Out of Stock"}</p>
        </div>
      ))}
    </div>
  );
}

export default App;