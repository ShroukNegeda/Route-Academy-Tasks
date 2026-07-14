import axios from "axios";

const BASE_URL = "https://ecommerce.routemisr.com/api/v1";

export const api = axios.create({
  baseURL: BASE_URL,
});

// Attach token to requests
api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.token = token;
    }
  }
  return config;
});

// ─── Auth ───────────────────────────────────────────────────────────────────
export const authAPI = {
  register: (data: {
    name: string;
    email: string;
    password: string;
    rePassword: string;
    phone: string;
  }) => api.post("/auth/signup", data),

  login: (data: { email: string; password: string }) =>
    api.post("/auth/signin", data),

  forgotPassword: (email: string) =>
    api.post("/auth/forgotPasswords", { email }),

  verifyResetCode: (resetCode: string) =>
    api.post("/auth/verifyResetCode", { resetCode }),

  resetPassword: (data: { email: string; newPassword: string }) =>
    api.put("/auth/resetPassword", data),

  changePassword: (data: {
    currentPassword: string;
    password: string;
    rePassword: string;
  }) => api.put("/users/changeMyPassword", data),
};

// ─── Products ───────────────────────────────────────────────────────────────
export const productsAPI = {
  getAll: (params?: {
    page?: number;
    limit?: number;
    keyword?: string;
    sort?: string;
    category?: string;
    brand?: string;
  }) => api.get("/products", { params }),

  getById: (id: string) => api.get(`/products/${id}`),
};

// ─── Categories ─────────────────────────────────────────────────────────────
export const categoriesAPI = {
  getAll: () => api.get("/categories"),
  getById: (id: string) => api.get(`/categories/${id}`),
  getSubcategories: (categoryId: string) =>
    api.get(`/categories/${categoryId}/subcategories`),
};

// ─── Brands ─────────────────────────────────────────────────────────────────
export const brandsAPI = {
  getAll: () => api.get("/brands"),
  getById: (id: string) => api.get(`/brands/${id}`),
};

// ─── Cart ────────────────────────────────────────────────────────────────────
export const cartAPI = {
  get: () => api.get("/cart"),
  add: (productId: string) => api.post("/cart", { productId }),
  remove: (productId: string) => api.delete(`/cart/${productId}`),
  updateQuantity: (productId: string, count: number) =>
    api.put(`/cart/${productId}`, { count }),
  clear: () => api.delete("/cart"),
  applyCoupon: (coupon: string) =>
    api.put("/cart/applyCoupon", { coupon }),
};

// ─── Wishlist ────────────────────────────────────────────────────────────────
export const wishlistAPI = {
  get: () => api.get("/wishlist"),
  add: (productId: string) => api.post("/wishlist", { productId }),
  remove: (productId: string) => api.delete(`/wishlist/${productId}`),
};

// ─── Orders ──────────────────────────────────────────────────────────────────
export const ordersAPI = {
  getUserOrders: (userId: string) => api.get(`/orders/user/${userId}`),
  createCashOrder: (
    cartId: string,
    shippingAddress: { details: string; phone: string; city: string }
  ) => api.post(`/orders/${cartId}`, { shippingAddress }),
  createOnlineOrder: (
    cartId: string,
    shippingAddress: { details: string; phone: string; city: string }
  ) =>
    api.post(`/orders/checkout-session/${cartId}`, { shippingAddress }, {
      params: { url: window.location.origin },
    }),
};

// ─── Addresses ───────────────────────────────────────────────────────────────
export const addressesAPI = {
  get: () => api.get("/addresses"),
  add: (address: {
    alias: string;
    details: string;
    phone: string;
    city: string;
    postalCode: string;
  }) => api.post("/addresses", address),
  remove: (addressId: string) => api.delete(`/addresses/${addressId}`),
  update: (
    addressId: string,
    address: {
      alias?: string;
      details?: string;
      phone?: string;
      city?: string;
      postalCode?: string;
    }
  ) => api.put(`/addresses/${addressId}`, address),
};
