import { create } from "zustand";

const initialOrderForm = {
  name: "",
  email: "",
  quantity: 1,
  paymentMethod: "credit",
};

const smartLockerProduct = {
  id: "smart-locker-001",
  name: "Smart Locker",
  price: 299.99,
  description:
    "Smart Locker como una cerradura digital dando una solución automatizada que permite cargar de forma segura tus dispositivos móviles. Gestionado mediante app móvil y escaneo QR.",
  image:
    "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=400&fit=crop",
  stock: 50,
};

export const useStore = create((set, get) => ({
  // Initial state
  product: smartLockerProduct,
  orderForm: initialOrderForm,
  stockPrediction: null,
  isLoadingPrediction: false,
  isProcessingOrder: false,
  orderComplete: false,

  // Actions
  setOrderForm: (form) =>
    set((state) => ({
      orderForm: { ...state.orderForm, ...form },
    })),

  setStockPrediction: (prediction) => set({ stockPrediction: prediction }),

  setLoadingPrediction: (loading) => set({ isLoadingPrediction: loading }),

  setProcessingOrder: (processing) => set({ isProcessingOrder: processing }),

  setOrderComplete: (complete) => set({ orderComplete: complete }),

  resetForm: () => set({ orderForm: initialOrderForm }),

  resetOrder: () =>
    set({
      orderComplete: false,
      isProcessingOrder: false,
      stockPrediction: null,
    }),
}));
