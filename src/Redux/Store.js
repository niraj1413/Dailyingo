import { configureStore } from "@reduxjs/toolkit";
import customerSlice from "../Redux/slices/CustomerSlice"
import searchReducer from "../Redux/slices/searchSlice";
import cartReducer from "../Redux/slices/cartSlice";
export const store = configureStore({
  reducer: {
    cart: cartReducer,
    reviews: customerSlice,
     search: searchReducer,
  },
});
