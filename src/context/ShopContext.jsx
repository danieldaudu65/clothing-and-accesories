import { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiRequest } from "../utils/apiRequest";
import toast from "react-hot-toast";

export const ShopContext = createContext();

const ShopContextProvider = (props) => {
  const currency = "NGN";
  const delivery_fee = 0;

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [userOrders, setUserOrders] = useState([]);

  const navigate = useNavigate();

  // ✅ Fetch user orders
  const fetchUserOrders = async () => {
    const { success, data } = await apiRequest("/user_order/my-orders", {
      method: "GET",
      token: localStorage.getItem("auth-token"),
    });

    if (success) {
      setUserOrders(data.orders);
    } else {
      toast.error("Failed to fetch orders");
    }
  };

  // ✅ Fetch all products
  const fetchAllProducts = async (showToast = true) => {
    const { success, data } = await apiRequest("/user_product/get-all-products");
    if (success && data.status) {
      setProducts(data.products);
      if (showToast) toast.success(`Loaded ${data.products.length} products`);
    } else {
      if (showToast) toast.error(data.msg || "Failed to load products");
    }
    setLoading(false);
  };

  // ✅ Fetch user cart
  const fetchCart = async () => {
    const token = localStorage.getItem("auth-token");
    if (!token) return setCartItems([]);

    const { success, data } = await apiRequest("/user_cart/getcartfromuser", {
      method: "GET",
      token,
    });

    if (success && data.cart) {
      setCartItems(data.cart);
    } else {
      toast.error(data.msg || "Failed to load cart");
    }
  };

  // ✅ On mount: fetch products + cart once
  useEffect(() => {
    fetchAllProducts(false);

    const user = localStorage.getItem("auth-token");
    if (user) {
      fetchCart();
    } else {
      setCartItems([]);
    }
  }, []);

  // ✅ Add item to cart
  const addToCart = async (productId, selectedOptions = {}) => {
    const token = localStorage.getItem("auth-token");

    if (!token) {
      toast.error("Please log in to add items to your cart");
      return;
    }

    if (!selectedOptions.size) {
      toast.error("Select product size");
      return;
    }

    if (!selectedOptions.color) {
      toast.error("Select product color");
      return;
    }

    const { success, data } = await apiRequest("/user_cart/addtocart", {
      method: "POST",
      body: { productId, selectedOptions, quantity: 1 },
      showSuccess: true,
    });

    if (success && data.cart) {
      setCartItems(data.cart);
    } else {
      toast.error(data?.msg || "Failed to add to cart");
    }
  };


  // ✅ Remove item from cart
  const removeFromCart = async (productId, selectedOptions = {}, fullRemove = false) => {
    const { success, data } = await apiRequest("/user_cart/removefromcart", {
      method: "POST",
      body: { productId, selectedOptions, fullRemove },
      showSuccess: true,
    });

    if (success && data.cart) {
      setCartItems(data.cart);
    } else {
      toast.error(data.msg || "Failed to remove item");
    }
  };

  // ✅ Update quantity
  const updateQuantity = async (productId, selectedOptions, quantity) => {
    const existingItem = cartItems.find(
      (item) =>
        (item.productId._id === productId || item.productId === productId) &&
        JSON.stringify(item.selectedOptions) === JSON.stringify(selectedOptions)
    );

    if (!existingItem) return;
    const delta = quantity - existingItem.quantity;

    if (delta > 0) {
      for (let i = 0; i < delta; i++)
        await addToCart(existingItem.productId._id || existingItem.productId, selectedOptions);
    } else if (delta < 0) {
      for (let i = 0; i < -delta; i++)
        await removeFromCart(existingItem.productId._id || existingItem.productId, selectedOptions);
    } else if (quantity === 0) {
      await removeFromCart(existingItem.productId._id || existingItem.productId, selectedOptions, true);
    }
  };

  // ✅ Helpers
  const getCartCount = () => cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const getCartAmount = () => cartItems.reduce((acc, item) => acc + item.quantity * item.price, 0);

  const value = {
    userOrders,
    products,
    currency,
    delivery_fee,
    search,
    setSearch,
    showSearch,
    setShowSearch,
    cartItems,
    addToCart,
    removeFromCart,
    getCartCount,
    updateQuantity,
    getCartAmount,
    navigate,
    fetchUserOrders,
    fetchCart, // ✅ Expose this too
  };

  return <ShopContext.Provider value={value}>{props.children}</ShopContext.Provider>;
};

export default ShopContextProvider;
