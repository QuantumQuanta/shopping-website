import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: [],
  reducers: {
    add(state, action) {
      console.log(action.payload);

      const item = state.find((i) => i.id == action.payload.id);
      if (item) {
        item.quantity += 1; // increase quantity
      } else {
        state.push({ ...action.payload, quantity: 1 }); // add new
      }
    },
    like(state, action) {
      const item = state.find((i) => i.id == action.payload.id);
      if (item) {
        item.likes -= 1; // increase likes
      } else {
        state.push({ ...action.payload, likes: 1 }); // add new
      }
    },
    remove(state, action) {
      console.log(action.payload);
      const item = state.find((i) => i.id == action.payload.id);
      if (item) {
        if (item.quantity > 1) {
          item.quantity -= 1; // decrease quantity
        } else {
          return state.filter((i) => i.id !== action.payload.id); // remove product completely
        }
      }
      return state;
    },
  },
});

export const { add, remove, like } = cartSlice.actions;
export default cartSlice.reducer;
