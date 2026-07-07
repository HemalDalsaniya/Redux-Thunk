// src/app/store.js
import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./UserSlice";

// Configure the store with the user reducer
const Store = configureStore({
  reducer: {
    users: userReducer,
  },
});

export default Store;
