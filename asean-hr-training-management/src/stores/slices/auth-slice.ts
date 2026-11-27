import { UserAccountResponse } from "@/types/user";
import { createSlice } from "@reduxjs/toolkit";
import { RootState } from "..";

interface AuthState {
  profile: null | UserAccountResponse;
  accessToken: null | string;
  rememberMe: boolean;
}
const initialState: AuthState = {
  profile: null,
  accessToken: null,
  rememberMe: false,
};

if (typeof window !== "undefined" && localStorage.getItem("accessToken")) {
  initialState.accessToken = localStorage.getItem("accessToken");
}

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser: (state: AuthState, { payload }) => {
      state.accessToken = typeof payload.accessToken !== "undefined" ? payload.accessToken : state.accessToken;
      localStorage.setItem("accessToken", state.accessToken ?? "");
      state.profile = payload.user;
      state.rememberMe = payload.rememberMe;
    },
    logout: (state: AuthState) => {
      state.profile = null;
      state.accessToken = null;
      state.rememberMe = false;
    },
  },
});

// Action creators are generated for each case reducer function
export const { setUser, logout } = authSlice.actions;

export default authSlice.reducer;
export const authSelector = (state: RootState) => state.auth;
