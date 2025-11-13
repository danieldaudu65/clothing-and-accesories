// utils/apiRequest.js
import { toast } from "react-hot-toast";

const API_URL = "http://localhost:4000"; // ✅ base URL only

export const apiRequest = async (
  endpoint,
  { method = "GET", body, token, showSuccess = false } = {}
) => {
  const toastId = toast.loading("Please wait...");

  try {
    // ✅ Get token automatically if not passed
    const authToken = token || localStorage.getItem("auth-token");

    const headers = {
      "Content-Type": "application/json",
    };

    if (authToken) {
      headers.Authorization = `Bearer ${authToken}`;
    }

    const response = await fetch(`${API_URL}${endpoint}`, {
      method,
      headers,
      ...(body && { body: JSON.stringify(body) }),
    });

    const data = await response.json();
    toast.dismiss(toastId);

    if (!response.ok) {
      toast.error(data.msg || "Something went wrong!");
      return { success: false, data };
    }

    if (showSuccess && (data.msg || data.message)) {
      toast.success(data.msg || data.message);
    }

    return { success: true, data };
  } catch (error) {
    toast.dismiss(toastId);
    toast.error("Network error! Please try again.");
    console.error("API Error:", error);
    return { success: false, data: null };
  }
};
