import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import Title from './Title';
import ProductItem from './ProductItem';

const BestSeller = () => {
    const { products } = useContext(ShopContext);
    const [bestSeller, setBestSeller] = useState([]);

    useEffect(() => {
        // Pick top 5 best-selling products (or first 5 for now)
        setBestSeller(products.slice(0, 5));
    }, [products]);

    return (
        <div className="my-10">
            <div className="text-center text-3xl py-8">
                <Title text1="BEST" text2="SELLERS" />
                <p className="w-2/4 m-auto text-xs sm:text-sm md:text-base text-gray-600">
                    Our best-selling products are listed here so our customers can see what’s most popular.
                </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-4">
                {bestSeller.map((item) => (
                    <ProductItem
                        key={item._id}
                        id={item._id}
                        images={item.images}
                        name={item.name}
                        price={item.newproductPrice}
                    />
                ))}
            </div>
        </div>
    );
};

export default BestSeller;
