import { createSlice } from "@reduxjs/toolkit";
const toppingSlice = createSlice({
  name: "product",
  initialState: {
    data: [],
  },
  reducers: {
  setTopping: (state, action) => {
    state.data = Array.isArray(action.payload) ? action.payload : [];
  }}
});

export const { setTopping} = toppingSlice.actions;
export default toppingSlice.reducer;