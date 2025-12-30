import React, { useState } from 'react';
import { useParams, useHistory } from 'react-router-dom';
import { useOrder } from '../context/OrderContext';

const OrderStatus = () => {
  const { id } = useParams();
  const { getOrder, updateOrder } = useOrder();
  const history = useHistory();
  const order = getOrder(id);
  const [currentQuantity, setCurrentQuantity] = useState(order?.quantity || 0);

  const increaseQuantity = () => {
    const newQuantity = currentQuantity + 1;
    setCurrentQuantity(newQuantity);
    updateOrder(parseInt(id), { quantity: newQuantity });
  };

  const decreaseQuantity = () => {
    const newQuantity = currentQuantity - 1;
    setCurrentQuantity(newQuantity);
    updateOrder(parseInt(id), { quantity: newQuantity });
  };

  return (
    <div>
      <p>Current Quantity: {currentQuantity}</p>
      <button onClick={increaseQuantity}>+</button>
      <button onClick={decreaseQuantity}>-</button>
      <button onClick={() => history.push(`/order/${id}`)}>
        Back to Order
      </button>
    </div>
  );
};

export default OrderStatus;