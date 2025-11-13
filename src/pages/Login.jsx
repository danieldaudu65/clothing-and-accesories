import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { apiRequest } from '../utils/apiRequest';
import { useNavigate } from 'react-router-dom';
import { AiFillEye, AiFillEyeInvisible } from 'react-icons/ai'; // ✅ eye icons

const Login = () => {
  const [currentState, setCurrentState] = useState('Login');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    phoneNumber: ''
  });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false); // ✅ password toggle

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const togglePassword = () => {
    setShowPassword(prev => !prev);
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      let endpoint = currentState === 'Login' ? '/user_auth/login' : '/user_auth/signup';
      let body = currentState === 'Login'
        ? { email: formData.email, password: formData.password }
        : {
          fullName: formData.fullName,
          email: formData.email,
          password: formData.password,
          phoneNumber: formData.phoneNumber
        };

      const { success, data } = await apiRequest(endpoint, {
        method: 'POST',
        body,
        showSuccess: true
      });

      if (!success) {
        toast.error(data.status || 'Something went wrong');
      } else {
        toast.success(data.status || 'Success');

        if (data.token) {
          localStorage.setItem('auth-token', data.token);
          localStorage.setItem("user", JSON.stringify(data.user));
        }

        if (currentState === 'Sign Up') {
          setCurrentState('Login');
          // toast.success('Signup successful! Please login.');
        } else {
          navigate('/');
        }
      }

    } catch (err) {
      console.error(err);
      toast.error('Server error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={onSubmitHandler} className='flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-gray-800'>
      <div className='inline-flex items-center gap-2 mb-2 mt-10'>
        <p className='prata-regular text-3xl'>{currentState}</p>
        <hr className='border-none h-[1.5px] w-8 bg-gray-800' />
      </div>

      {currentState === 'Sign Up' && (
        <>
          <input
            type="text"
            name="fullName"
            className='w-full px-3 py-2 border border-gray-800'
            placeholder='Full Name'
            value={formData.fullName}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="phoneNumber"
            className='w-full px-3 py-2 border border-gray-800'
            placeholder='Phone Number'
            value={formData.phoneNumber}
            onChange={handleChange}
            required
          />
        </>
      )}

      {/* Email Input */}
      <input
        type="email"
        name="email"
        className='w-full px-3 py-2 border border-gray-800'
        placeholder='Email'
        value={formData.email}
        onChange={handleChange}
        required
      />

      {/* Password Input with eye toggle */}
      <div className='relative w-full'>
        <input
          type={showPassword ? 'text' : 'password'}
          name="password"
          className='w-full px-3 py-2 border border-gray-800'
          placeholder='Password'
          value={formData.password}
          onChange={handleChange}
          required
        />
        <span
          className='absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-600'
          onClick={togglePassword}
        >
          {showPassword ? <AiFillEyeInvisible size={20} /> : <AiFillEye size={20} />}
        </span>
      </div>

      <div className='w-full flex justify-between text-sm mt-[-8px]'>
        <p className='cursor-pointer'>Forgot your password?</p>
        {
          currentState === 'Login'
            ? <p className='cursor-pointer' onClick={() => setCurrentState('Sign Up')}>Create account</p>
            : <p className='cursor-pointer' onClick={() => setCurrentState('Login')}>Login Here</p>
        }
      </div>

      <button
        className='bg-black text-white font-light px-8 py-2 mt-4'
        disabled={loading}
      >
        {loading ? 'Please wait...' : (currentState === 'Login' ? 'Sign In' : 'Sign Up')}
      </button>
    </form>
  );
};

export default Login;
