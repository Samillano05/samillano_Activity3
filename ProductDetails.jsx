import { useState } from 'react';

function ProductDetails({ onCalculate, onReset }) {
  const [productName, setProductName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [unitPrice, setUnitPrice] = useState('');

  const handleCalculate = () => {
    const qty = parseFloat(quantity);
    const price = parseFloat(unitPrice);
    if (productName && !isNaN(qty) && !isNaN(price)) {
      const total = qty * price;
      onCalculate({ productName, quantity: qty, unitPrice: price, total });
    }
  };

  const handleReset = () => {
    setProductName('');
    setQuantity('');
    setUnitPrice('');
    onReset();
  };

  return (
    <div className="product-details">
      <h2>Product Details</h2>
      <div className="form-group">
        <label>Product Name:</label>
        <input
          type="text"
          value={productName}
          onChange={(e) => setProductName(e.target.value)}
        />
      </div>
      <div className="form-group">
        <label>Quantity:</label>
        <input
          type="number"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />
      </div>
      <div className="form-group">
        <label>Unit Price:</label>
        <input
          type="number"
          value={unitPrice}
          onChange={(e) => setUnitPrice(e.target.value)}
        />
      </div>
      <button className="btn btn-primary" onClick={handleCalculate}>Calculate</button>
      <button className="btn btn-secondary" onClick={handleReset}>Reset</button>
    </div>
  );
}

export default ProductDetails;