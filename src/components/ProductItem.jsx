import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import { Link } from 'react-router-dom';

const ProductItem = ({ id, images, name, price }) => {
    const { currency } = useContext(ShopContext);

    // Use first image if available, fallback otherwise
    const imgSrc = images && images.length > 0
        ? images[0].url
        : 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=60';

    return (
        <Link className="text-gray-700 cursor-pointer" to={`/product/${id}`}>
            <div className="overflow-hidden">
                <img
                    src={imgSrc}
                    className="hover:scale-110 transition max-h-[250px] md:max-h-auto lg:max-h-max ease-in-out border border-gray-200"
                    alt={name}
                />
            </div>
            <p className="pt-3 pb-1 text-sm">{name}</p>
            <p className="text-sm font-medium">{currency} {price}</p>
        </Link>
    );
};

export default ProductItem;
