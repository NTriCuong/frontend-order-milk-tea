import { createSlice } from "@reduxjs/toolkit";
const dataOrderSlice = createSlice({
  name: "order-item",
  initialState: {
    data: [],
  },
  reducers: {
  addItemOrder: (state, action) => {
    state.data = [...(state.data || []), action.payload]; //immutable
  },
  clearOrder: (state, action) => {
    state.data = []; 
    }
},
});

export const { addItemOrder,clearOrder} = dataOrderSlice.actions;
export default dataOrderSlice.reducer;