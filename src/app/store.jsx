import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../features/cart/cartSlice";
import notesReducer from "../features/notes/notesSlice";
import userReducer from "../features/users/userSlice";
import likeReducer from "../features/likes/likeSlice";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    notes: notesReducer,
    users: userReducer,
    likes: likeReducer
  }
});
