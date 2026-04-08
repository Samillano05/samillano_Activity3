import { useEffect, useState } from 'react';
import ProductDetails from './ProductDetails';
import BillingDetails from './BillingDetails';

function PriceChecker() {
  useEffect(() => {
    document.title = 'Price Checker';
  }, []);

  const [billingData, setBillingData] = useState(null);

  const handleCalculate = (data) => {
    setBillingData(data);
  };

  const handleReset = () => {
    setBillingData(null);
  };

  return (
    <div className="page">
      <div className="price-checker">
        <h1>Price Checker</h1>
        <ProductDetails onCalculate={handleCalculate} onReset={handleReset} />
        {billingData && <BillingDetails data={billingData} />}
      </div>
    </div>
  );
}

export default PriceChecker;