import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  reviews: [
    {
      id: 1,
      name: "Rirai Rie",
      profession: "Food Blogger",
      rating: 3,
      para: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
      image: "customer1",
    },
    {
      id: 2,
      name: "Aaxsa Stoinis",
      profession: "Chef",
      rating: 3,
      para: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
      image: "customer2",
    },
    {
      id: 3,
      name: "Ruiya Elise",
      profession: "Software Engineer",
      rating: 5,
      para: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
      image: "customer3",
    },
    {
      id: 4,
      name: "Muzan Clay",
      profession: "Banker",
      rating: 3,
      para: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
      image: "customer4",
    },
    {
      id: 5,
      name: "Vini Roy",
      profession: "Model",
      rating: 4,
      para: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
      image: "customer5",
    },
  ],
};

const customerSlice = createSlice({
  name: "reviews",
  initialState,
  reducers: {
    addReview: (state, action) => {
      state.reviews.unshift(action.payload);
    },
  },
});

export const { addReview } = customerSlice.actions;
export default customerSlice.reducer;
