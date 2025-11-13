import React, { useState } from "react";
import { apiRequest } from "../utils/apiRequest";
import toast from "react-hot-toast";

const NewsLetterBox = () => {
  const [email, setEmail] = useState("");

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    const { success, data } = await apiRequest("/user_newsletter/subscribe", {
      method: "POST",
      body: { email },
      showSuccess: true, // automatically shows success toast if backend sends a msg
    });

    if (success) {
      setEmail("");
    } else {
    //   toast.error(data?.message || "Subscription failed!");
    }
  };

  return (
    <div className="text-center">
      <p className="text-2xl font-medium text-gray-800">
        Subscribe now & get 20% off your first purchase!
      </p>
      <p className="text-gray-400 mt-3">
        Join our community to stay updated with the latest trends and exclusive
        offers. Don't miss out!
      </p>

      <form
        onSubmit={onSubmitHandler}
        className="w-full sm:w-1/2 flex items-center gap-3 mx-auto my-6 border pl-3"
      >
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="flex-1 outline-none"
          required
        />
        <button
          type="submit"
          className="bg-black text-white text-xs px-10 py-4"
        >
          SUBSCRIBE
        </button>
      </form>
    </div>
  );
};

export default NewsLetterBox;
