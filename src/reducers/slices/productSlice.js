import { createSlice } from "@reduxjs/toolkit";
const productSlice = createSlice({
  name: "product",
  initialState: {
    data: [],
  },
  reducers: {
  setProduct: (state, action) => {
    state.data = Array.isArray(action.payload) ? action.payload : [];
  }}
});

export const { setProduct} = productSlice.actions;
export default productSlice.reducer;