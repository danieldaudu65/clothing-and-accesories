import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "../components/Title";
import { assets } from "../assets/assets";
import CartTotal from "../components/CartTotal";

const Cart = () => {
  const { currency, cartItems, updateQuantity, navigate } = useContext(ShopContext);
  const [cartData, setCartData] = useState([]);
  const [totalItems, setTotalItems] = useState(0);

  useEffect(() => {
    if (cartItems && cartItems.length > 0) {
      const tempData = cartItems.map((item) => ({
        _id: item._id,
        productId: item.productId,
        quantity: item.quantity || 1,
        selectedOptions: {
          size: item.selectedOptions?.size || "",
          color: item.selectedOptions?.color || "",
        },
      }));

      setCartData(tempData);
      const total = cartItems.reduce((acc, cur) => acc + cur.quantity, 0);
      setTotalItems(total);
      console.log(cartData);

    } else {
      setCartData([]);
      setTotalItems(0);
    }
  }, [cartItems]);

  return (
    <div className="border-t pt-14">
      {/* Header */}
      <div className="text-2xl mb-3 flex items-center justify-between">
        <Title text1="YOUR" text2="CART" />
        <p className="text-gray-600 text-sm">
          ({totalItems} {totalItems === 1 ? "item" : "items"})
        </p>
      </div>

      {/* Cart Items */}
      <div>
        {cartData.length === 0 ? (
          <p className="text-center text-gray-500 py-10">Your cart is empty</p>
        ) : (
          cartData.map((item) => {
            const productData = item.productId;
            if (!productData) return null;

            // ✅ Get first image from array
            const productImage =
              productData.images && productData.images.length > 0
                ? productData.images[0].url
                : "/fallback.jpg";

            const productPrice =
              productData.newproductPrice || productData.oldproductPrice || 0;

            return (
              <div
                key={item._id}
                className="py-4 border-t border-b text-gray-700 grid grid-cols-[4fr_0.5fr_0.5fr] sm:grid-cols-[4fr_2fr_0.5fr] items-center gap-4"
              >
                {/* Product Info */}
                <div className="flex items-start gap-6">
                  <img
                    src={productImage}
                    className="w-16 sm:w-20 object-cover rounded-md"
                    alt={productData.name || "Product"}
                  />
                  <div>
                    <p className="text-sm sm:text-lg font-medium">
                      {productData.name}
                    </p>
                    <div className="flex items-center gap-5 mt-2">
                      <p>
                        {currency}
                        {(productPrice * item.quantity).toLocaleString()}
                      </p>
                      <p className="px-2 sm:px-3 sm:py-1 border bg-slate-50 text-sm">
                        {item.selectedOptions.size}
                      </p>
                      <p className="px-2 sm:px-3 sm:py-1 border bg-slate-50 text-sm">
                        {item.selectedOptions.color}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Quantity Input */}
                <input
                  type="number"
                  min={1}
                  value={item.quantity}
                  className="border max-w-10 sm:max-w-20 px-1 sm:px-2 p-1"
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    if (val > 0)
                      updateQuantity(item._id, item.selectedOptions, val);
                  }}
                />

                {/* Remove Icon */}
               <img
  onClick={() =>
    updateQuantity(
      item.productId._id || item.productId,
      item.selectedOptions,
      item.quantity - 1 // <-- just decrease by 1
    )
  }
  src={assets.bin_icon}
  className="w-4 mr-4 sm:w-5 cursor-pointer"
  alt="Remove"
/>

              </div>
            );
          })
        )}
      </div>

      {/* Totals Section */}
      <div className="flex justify-end my-20">
        <div className="w-full sm:w-[450px]">
          <CartTotal />
          <div className="w-full text-end">
            <button
              onClick={() => navigate("/place-order")}
              className="bg-black text-white text-sm my-8 px-8 py-3"
            >
              PROCEED TO CHECKOUT
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
