import { createSlice } from "@reduxjs/toolkit";
const initialState = {
  value: 0,
};
const cart = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem: (state) => {
      state.value += 1;
    },
  },
});

export const { addItem } = cart.actions;
export default cart.reducer;
