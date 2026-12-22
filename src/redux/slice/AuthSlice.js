import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  currentUserEmail: null,
  users: [], // { email, salt, passwordHash }
};

const AuthSlice = createSlice({
  name: "AuthSlice",
  initialState,
  reducers: {
    signedUp: (state, action) => {
      state.users.push(action.payload);
    },
    signedIn: (state, action) => {
      state.currentUserEmail = action.payload;
    },
    signedOut: (state) => {
      state.currentUserEmail = null;
    },
  },
});

export const { signedUp, signedIn, signedOut } = AuthSlice.actions;

export const selectCurrentUserEmail = (state) => state.AuthSlice.currentUserEmail;
export const selectUsers = (state) => state.AuthSlice.users;

export default AuthSlice.reducer;
