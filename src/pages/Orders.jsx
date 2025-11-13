import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import Title from '../components/Title';
import { ClipLoader } from 'react-spinners';

const Orders = () => {
  const { userOrders, fetchUserOrders, currency } = useContext(ShopContext);
  const [loadingOrders, setLoadingOrders] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('auth-token');
    if (token) {
      setLoadingOrders(true);
      fetchUserOrders().finally(() => setLoadingOrders(false));
    }
  }, []);

  if (loadingOrders) {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <ClipLoader size={40} color="#4ade80" />
      </div>
    );
  }

  if (userOrders.length === 0) {
    return (
      <div className="pt-16 text-center text-gray-400">
        <Title text1={'MY'} text2={'ORDERS'} />
        <p className="mt-6">You have no orders yet.</p>
      </div>
    );
  }

  return (
    <div className="border-t pt-16">
      <div className="text-2xl">
        <Title text1={'MY'} text2={'ORDERS'} />
      </div>
      <div className="flex flex-col gap-6 mt-6">
        {userOrders.map((order) => (
          <div
            key={order._id}
            className="py-4 border-t border-b text-gray-700 flex flex-col gap-4"
          >
            {order.items.map((item, index) => (
              <div
                key={index}
                className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"
              >
                <div className="flex items-start gap-6 text-sm">
                  <img
                    src={item.productId.images[0].url}
                    className="w-16 sm:w-20"
                    alt={item.productId.name}
                  />

                  <div>
                    <p className="sm:text-base font-medium">{item.productId.name}</p>
                    <div className="flex items-center gap-3 mt-2 text-base text-gray-700">
                      <p className="text-lg">
                        {currency} {item.price}
                      </p>
                      <p>Quantity: {item.quantity}</p>
                      <p>Size: {item.selectedOptions?.size || 'N/A'}</p>
                    </div>
                  </div>
                </div>
                <div className="md:w-1/2 flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <p
                      className={`min-w-2 h-2 rounded-full ${order.paymentStatus === 'success' ? 'bg-green-500' : 'bg-yellow-500'
                        }`}
                    ></p>
                    <p className="text-sm md:text-base">
                      {order.paymentStatus === 'success' ? 'Paid' : 'Pending'}
                    </p>
                  </div>
                  <button className="border px-4 py-2 text-sm font-medium rounded-sm">
                    Track Order
                  </button>
                </div>
              </div>
            ))}
            <p className="mt-2 text-gray-400 text-sm">
              Order Date: {new Date(order.createdAt).toLocaleDateString()}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
