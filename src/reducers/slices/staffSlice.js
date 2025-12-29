import { createSlice } from "@reduxjs/toolkit";
const staffSlice = createSlice({
  name: "category",
  initialState: {
    data: [],
  },
  reducers: {
  setStaff: (state, action) => {
    state.data = Array.isArray(action.payload) ? action.payload : [];
  }}
});

export const { setStaff} = staffSlice.actions;
export default staffSlice.reducer;