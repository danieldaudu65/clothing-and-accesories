// src/pages/MyProfile.jsx
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const MyProfile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [totalOrders, setTotalOrders] = useState(0);

  useEffect(() => {
    // Grab user info from localStorage (or context if you prefer)
    const storedUser = JSON.parse(localStorage.getItem('user'));
    if (!storedUser) {
      navigate('/login'); // redirect if not logged in
      return;
    }
    setUser(storedUser);

    // For demo, let's get total orders from localStorage too
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    setTotalOrders(orders.length);
  }, [navigate]);

  if (!user) return null; // optional loading state

  return (
    <div className="min-h-screen flex flex-col items-center pt-16 px-4">
      <h1 className="text-2xl font-bold mb-6">My Profile</h1>
      <div className="w-full max-w-md bg-white shadow-md rounded p-6 flex flex-col gap-4">
        <p><strong>Name:</strong> {user.fullName || user.name}</p>
        <p><strong>Username:</strong> {user.username || user.email.split('@')[0]}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Total Orders:</strong> {totalOrders}</p>
      </div>
    </div>
  );
};

export default MyProfile;
