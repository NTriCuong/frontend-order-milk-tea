import { createSlice } from "@reduxjs/toolkit";
const branchSlice = createSlice({
  name: "category",
  initialState: {
    data: [],
  },
  reducers: {
  setBranch: (state, action) => {
    state.data = Array.isArray(action.payload) ? action.payload : [];
  }}
});

export const { setBranch} = branchSlice.actions;
export default branchSlice.reducer;