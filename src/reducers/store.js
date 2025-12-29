import { configureStore } from '@reduxjs/toolkit';
import categorySlice from './slices/categorySlice';
import branchSlice from './slices/branchSlice';
import productSlice from './slices/productSlice';
import staffSlice from './slices/staffSlice';
import toppingSlice from './slices/toppingSlice';
import dataOrderSlice from './slices/orderItem';



const store = configureStore({
  reducer: {
    // nơi thêm các reducer vào store
    //folder features là nơi chứa các reducer mỗi reducer là 1 state
    category:categorySlice,
    branch:branchSlice,
    product:productSlice,
    staff:staffSlice,
    topping:toppingSlice,
    order:dataOrderSlice
  }
});

// export const selecDataClient = (state)=>state.client?.email||''
export const selectOrder = (state)=>state.order?.data||[];
export const selectCategory = (state)=>state.category?.data||[];
export const selectBranch = (state)=>state.branch?.data||[];
export const selectProduct = (state)=>state.product?.data||[];
export const selectStaff = (state)=>state.staff?.data||[];
export const selectTopping = (state)=>state.topping?.data||[];


export default store;