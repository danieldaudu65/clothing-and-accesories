import React, { useContext, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { assets } from '../assets/assets';
import logo from '../assets/logo2.png';
import { ShopContext } from '../context/ShopContext';

const Navbar = () => {
    const [visual, setVisual] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const navigate = useNavigate();
    const { setShowSearch, getCartCount } = useContext(ShopContext);

    // Get login state
    const user = JSON.parse(localStorage.getItem('user')); // assuming you store user info

    const handleLogout = () => {
        localStorage.removeItem('user');
        localStorage.removeItem('auth-token');
        setDropdownOpen(false);
        navigate('/'); // redirect to home after logout
    };

    return (
        <div className='flex items-center justify-between py-5 font-medium'>
            <span><img src={logo} className='w-20 -ml-4' alt="" /></span>

            <ul className='hidden sm:flex gap-5 text-sm text-gray-700'>
                <NavLink to='/' className=' font-[600] flex flex-col items-center gap-1'>
                    <p>HOME</p>
                </NavLink>
                <NavLink to='/collection' className=' font-[600] flex flex-col items-center gap-1'>
                    <p>COLLECTION</p>
                </NavLink>
                <NavLink to='/about' className=' font-[600] flex flex-col items-center gap-1'>
                    <p>ABOUT</p>
                </NavLink>
                <NavLink to='/contact' className=' font-[600] flex flex-col items-center gap-1'>
                    <p>CONTACT</p>
                </NavLink>
            </ul>

            <div className='flex items-center gap-6'>
                {/* <img
                    onClick={() => setShowSearch(true)}
                    src={assets.search_icon}
                    alt=""
                    className='w-5 cursor-pointer'
                /> */}

                {/* Profile dropdown */}
                <div className='relative'>
                    <img
                        src={assets.profile_icon}
                        className='w-5 cursor-pointer'
                        alt="Profile"
                        onClick={() => setDropdownOpen(!dropdownOpen)}
                    />
                    {dropdownOpen && (
                        <div className='absolute right-0 pt-4 w-36 py-3 px-5 shadow-lg bg-slate-100 text-gray-500 rounded flex flex-col gap-2'>
                            {!user ? (
                                <p
                                    className='cursor-pointer hover:text-black'
                                    onClick={() => { setDropdownOpen(false); navigate('/login'); }}
                                >
                                    Login
                                </p>
                            ) : (
                                <>
                                    <p
                                        // onClick={() => { setDropdownOpen(false); navigate('/profile'); }}
                                        className='cursor-pointer hover:text-black'>My Profile</p>
                                    <p
                                        className='cursor-pointer hover:text-black'
                                        onClick={() => { setDropdownOpen(false); navigate('/orders'); }}
                                    >
                                        Orders
                                    </p>
                                    <p
                                        className='cursor-pointer hover:text-black'
                                        onClick={handleLogout}
                                    >
                                        Logout
                                    </p>
                                </>
                            )}
                        </div>
                    )}
                </div>

                {/* Cart icon - always present */}
                <Link
                    to={user ? '/cart' : '/login'} // go to login if not logged in
                    className='relative'
                >
                    <img src={assets.cart_icon} className='w-5 min-w-5' alt="Cart" />
                    {getCartCount() > 0 && (
                        <p className='absolute right-[-5px] bottom-[-5px] w-4 text-center leading-4 bg-black text-white aspect-square rounded-full text-[8px]'>{getCartCount()}</p>
                    )}
                </Link>


                {/* Mobile menu icon */}
                <img
                    onClick={() => setVisual(true)}
                    src={assets.menu_icon}
                    className='w-5 cursor-pointer sm:hidden'
                    alt="Menu"
                />
            </div>

            {/* Side bar menu for smaller screen */}
            <div className={`absolute top-0 right-0 overflow-hidden bg-white transition-all ${visual ? 'w-full' : 'w-0'}`}>
                <div className='flex flex-col text-gray-600'>
                    <div onClick={() => setVisual(false)} className='flex items-center cursor-pointer gap-4 p-3'>
                        <img src={assets.dropdown_icon} className='h-4 rotate-180' alt="" />
                        <p>Back</p>
                    </div>
                    <NavLink to='/' className='py-2 pl-6 border' onClick={() => setVisual(false)}>HOME</NavLink>
                    <NavLink to='/collection' className='py-2 pl-6 border' onClick={() => setVisual(false)}>COLLECTION</NavLink>
                    <NavLink to='/about' className='py-2 pl-6 border' onClick={() => setVisual(false)}>ABOUT</NavLink>
                    <NavLink to='/contact' className='py-2 pl-6 border' onClick={() => setVisual(false)}>CONTACT</NavLink>
                </div>
            </div>
        </div>
    );
};

export default Navbar;
