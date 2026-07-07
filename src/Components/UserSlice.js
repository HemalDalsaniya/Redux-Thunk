// src/features/users/userSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// Create an async thunk to fetch users
export const fetchUsers = createAsyncThunk("users/fetchUsers", // The action type string
  async () => {
    const response = await axios.get("https://jsonplaceholder.typicode.com/users");
    return response.data; // The data to be used in the reducer
  }
);

const initialState = {
  users: [],
  status: 'idle' , 
  error: null,
};

// Create a slice with builder syntax
const userSlice = createSlice({ 
  name: "users",

  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.status = "Loading";
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.status = "Success";
        state.users = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.status = "Failed";
        state.error = action.error.message;
      });
  },
});

export default userSlice.reducer;
