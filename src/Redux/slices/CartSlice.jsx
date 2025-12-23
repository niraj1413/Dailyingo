import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: { cart: [] },
  reducers: {
    addToCart: (state, action) => {
      const item = state.cart.find(i => i.id === action.payload.id);
      if (item) {
        item.qty += 1;
      } else {
        state.cart.push({ ...action.payload, qty: 1 });
      }
    },
    removeFromCart: (state, action) => {
      state.cart = state.cart.filter(i => i.id !== action.payload.id);
    },
    incrementQty: (state, action) => {
      const item = state.cart.find(i => i.id === action.payload.id);
      if (item) item.qty += 1;
    },
    decrementQty: (state, action) => {
      const item = state.cart.find(i => i.id === action.payload.id);
      if (item && item.qty > 1) item.qty -= 1;
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  incrementQty,
  decrementQty,
} = cartSlice.actions;

export default cartSlice.reducer;
