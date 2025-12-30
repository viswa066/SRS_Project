import React, { useState } from 'react';
import { useOrder } from '../context/OrderContext';
import { useHistory } from 'react-router-dom';

const AddOrder = () => {
  const [productName, setProductName] = useState('');
  const [quantity, setQuantity] = useState('');
  const { addOrder } = useOrder();
  const history = useHistory();

  const handleSubmit = (e) => {
    e.preventDefault();
    addOrder({
      productName,
      quantity: parseInt(quantity)
    });
    history.push('/');
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Product Name"
          value={productName}
          onChange={(e) => setProductName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default AddOrder;