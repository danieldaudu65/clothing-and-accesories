import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import Title from './Title';
import ProductItem from './ProductItem';

const RelatedProduct = ({ category, subCategory }) => {
    const { products } = useContext(ShopContext);
    const [related, setRelated] = useState([]);

    useEffect(() => {
        if (products.length > 0) {
            const filtered = products.filter(
                (item) => item.category === category && item.subCategory === subCategory
            );

            // Exclude the currently viewed product if needed
            setRelated(filtered.slice(0, 5));
        }
    }, [products, category, subCategory]);

    if (related.length === 0) {
        return null; // or show a placeholder like "No related products"
    }

    return (
        <div className="my-24">
            <div className="text-center py-4">
                <Title text1="RELATED" text2="PRODUCTS" />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {related.map((item) => (
                    <ProductItem
                        key={item._id}
                        id={item._id}
                        name={item.name}
                        price={item.newproductPrice || item.price}
                        images={item.images}
                    />

                ))}
            </div>
        </div>
    );
};

export default RelatedProduct;
