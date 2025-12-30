import React from 'react';
import { useOrder } from '../context/OrderContext';
import { useHistory } from 'react-router-dom';

const OrderList = () => {
  const { orders } = useOrder();
  const history = useHistory();

  return (
    <div>
      <h1>Order List</h1>
      <button onClick={() => history.push('/add-order')}>Add Order</button>
      <div>
        {orders.map(order => (
          <div key={order.id} onClick={() => history.push(`/order/${order.id}`)}>
            {order.productName}
          </div>
        ))}
        <div onClick={() => history.push('/order/999')}>Non-existent Order</div>
      </div>
    </div>
  );
};

export default OrderList;