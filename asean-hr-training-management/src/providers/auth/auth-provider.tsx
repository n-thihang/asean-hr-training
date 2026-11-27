"use client";

import { authRepository } from "@/repositories/auth/auth.repository";
import { logout, setUser } from "@/stores/slices/auth-slice";
import { LoginRequest } from "@/types/auth";
import { UserAccountResponse } from "@/types/user";
import { useAppDispatch, useAppSelector } from "@hooks/*";
import { NotificationContext } from "@providers/notification/notification-provider";
import React, { PropsWithChildren, useContext, useState } from "react";
import dynamic from "next/dynamic";
const OtpVerificationModal = dynamic(() => import("@components/modals/otp-verification-modal"), {
  ssr: false,
});

export interface AuthContextProps {
  isLoginLoading: boolean;
  login: (request: LoginRequest) => Promise<void>;
  logOut: () => void;
  profile: null | UserAccountResponse;
  accessToken: null | string;
}

export const AuthContext = React.createContext<Partial<AuthContextProps>>({});

export const AuthProvider = ({ children }: PropsWithChildren) => {
  const [isLoginLoading, setIsLoginLoading] = useState<boolean>(false);
  const [isOtpModalShow, setIsOtpModalShow] = useState<boolean>(false);

  const { notify } = useContext(NotificationContext);

  const dispatch = useAppDispatch();
  const { accessToken, profile } = useAppSelector((state) => state.auth);

  const login = async (request: LoginRequest) => {
    setIsLoginLoading(true);
    try {
      const { token, user } = await authRepository.login(request);

      setIsLoginLoading(false);

      dispatch(setUser({ profile: user }));

      if (user.userLoginData.isTwoFactorEnabled) {
        setIsOtpModalShow(true);
      } else {
        dispatch(setUser({ accessToken: token.accessToken }));
        notify.success({ message: "Login successfully!" });
      }
    } catch (error: unknown) {
      setIsLoginLoading(false);
      throw error;
    }
  };

  const logOut = () => {
    authRepository.logout();
    dispatch(logout());
    localStorage.clear();
  };

  return (
    <AuthContext.Provider
      value={{
        isLoginLoading,
        login,
        logOut,
        accessToken,
        profile,
      }}
    >
      {children}
      <OtpVerificationModal isShow={isOtpModalShow} onClose={() => setIsOtpModalShow(false)} />
    </AuthContext.Provider>
  );
};
