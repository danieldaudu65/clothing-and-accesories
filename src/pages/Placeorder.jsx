import React, { useState, useEffect, useContext } from 'react';
import Title from '../components/Title';
import CartTotal from '../components/CartTotal';
import { ShopContext } from '../context/ShopContext';
import { ClipLoader } from 'react-spinners';
import { apiRequest } from '../utils/apiRequest';

const Placeorder = () => {
  const { cartItems, getCartAmount, navigate } = useContext(ShopContext);
  const [address, setAddress] = useState({
    firstName: '',
    lastName: '',
    email: '',
    street: '',
    city: '',
    state: '',
    zip: '',
    country: '',
    phone: ''
  });
  const [loading, setLoading] = useState(false);
  const [paystackReady, setPaystackReady] = useState(false);

  const handleChange = (e) =>
    setAddress((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  // ✅ Properly load Paystack SDK and wait for readiness
  useEffect(() => {
    const loadPaystack = () => {
      if (window.PaystackPop) {
        setPaystackReady(true);
        return;
      }

      const script = document.createElement('script');
      script.src = 'https://js.paystack.co/v1/inline.js';
      script.async = true;
      script.onload = () => setPaystackReady(true);
      script.onerror = () => alert('Failed to load Paystack SDK.');
      document.body.appendChild(script);
    };

    loadPaystack();
  }, []);

  const handlePayment = async () => {
    for (let key in address) {
      if (!address[key]) {
        alert('Please fill all fields');
        return;
      }
    }

    if (!paystackReady || !window.PaystackPop) {
      alert('Payment system not ready. Please wait a few seconds.');
      return;
    }

    try {
      setLoading(true);
      console.log('Starting payment...');

      const items = cartItems.map((item) => ({
        productId: item.productId._id || item.productId,
        quantity: item.quantity,
        price: item.price,
        selectedOptions: item.selectedOptions
      }));

      const saveRes = await apiRequest('/user_order/create', {
        method: 'POST',
        body: {
          items,
          address,
          totalAmount: getCartAmount(),
          paymentStatus: 'pending'
        },
        token: localStorage.getItem('auth-token')
      });

      if (!saveRes.success) {
        setLoading(false);
        alert('Failed to create order.');
        return;
      }

      const orderData = saveRes.data.order;
      console.log('Order created:', orderData);

      // ✅ Paystack setup (make sure callback is a plain sync function)
      const handler = window.PaystackPop.setup({
        key: 'pk_live_83d1f3b1b376e3bf9f932ea9b3c30cc199ce273b', // use your TEST key here
        email: address?.email,
        amount: getCartAmount() * 100,
        currency: 'NGN',
        metadata: {
          orderId: orderData._id,
          custom_fields: [
            {
              display_name: 'Customer Name',
              variable_name: 'customer_name',
              value: `${address.firstName} ${address.lastName}`
            }
          ]
        },
        callback: function (response) {
          console.log('✅ Paystack payment success:', response);

          // handle async after callback
          (async () => {
            try {
              await apiRequest('/user_order/mark_as_paid', {
                method: 'POST',
                body: {
                  reference: response.reference,
                  orderId: orderData._id
                },
                token: localStorage.getItem('auth-token')
              });
              navigate('/orders');
            } catch (err) {
              console.error('❌ Error marking as paid:', err);
            } finally {
              setLoading(false);
            }
          })();
        },
        onClose: function () {
          console.log('⚠️ Paystack popup closed');
          setLoading(false);
        }
      });

      handler.openIframe();
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  return (
    <div className='flex flex-col sm:flex-row gap-4 pt-5 sm:pt-14 min-h-[80vh]'>
      <div className='flex flex-col gap-4 w-full sm:max-w-[480px]'>
        <Title text1='DELIVERY' text2='INFORMATION' />
        <div className='flex gap-3'>
          <input
            name='firstName'
            value={address.firstName}
            onChange={handleChange}
            placeholder='First name'
            className='border py-1.5 px-3.5 w-full border-gray-300 rounded'
          />
          <input
            name='lastName'
            value={address.lastName}
            onChange={handleChange}
            placeholder='Last name'
            className='border py-1.5 px-3.5 w-full border-gray-300 rounded'
          />
        </div>
        <input
          name='email'
          value={address.email}
          onChange={handleChange}
          placeholder='Email'
          className='border py-1.5 px-3.5 w-full border-gray-300 rounded'
        />
        <input
          name='street'
          value={address.street}
          onChange={handleChange}
          placeholder='Street'
          className='border py-1.5 px-3.5 w-full border-gray-300 rounded'
        />
        <div className='flex gap-3'>
          <input
            name='city'
            value={address.city}
            onChange={handleChange}
            placeholder='City'
            className='border py-1.5 px-3.5 w-full border-gray-300 rounded'
          />
          <input
            name='state'
            value={address.state}
            onChange={handleChange}
            placeholder='State'
            className='border py-1.5 px-3.5 w-full border-gray-300 rounded'
          />
        </div>
        <div className='flex gap-3'>
          <input
            name='zip'
            value={address.zip}
            onChange={handleChange}
            placeholder='Zip code'
            className='border py-1.5 px-3.5 w-full border-gray-300 rounded'
          />
          <input
            name='country'
            value={address.country}
            onChange={handleChange}
            placeholder='Country'
            className='border py-1.5 px-3.5 w-full border-gray-300 rounded'
          />
        </div>
        <input
          name='phone'
          value={address.phone}
          onChange={handleChange}
          placeholder='Phone'
          className='border py-1.5 px-3.5 w-full border-gray-300 rounded'
        />
      </div>

      <div className='w-full sm:max-w-[480px] mt-8'>
        <CartTotal />
        <div className='w-full text-end mt-8'>
          <button
            onClick={handlePayment}
            disabled={loading || !paystackReady}
            className={`bg-black text-white px-16 py-3 text-sm flex justify-center items-center ${
              loading ? 'opacity-70 cursor-not-allowed' : ''
            }`}
          >
            {loading ? (
              <ClipLoader size={20} color='#fff' />
            ) : (
              'PAY WITH PAYSTACK'
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Placeorder;
