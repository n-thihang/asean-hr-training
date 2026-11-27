"use client";

import { authRepository } from "@/repositories/auth/auth.repository";
import { NotificationContext } from "@providers/notification/notification-provider";
import { useSearchParams } from "next/navigation";
import { useContext } from "react";

export function ResendCodeMessage() {
  const params = useSearchParams();
  const { notify } = useContext(NotificationContext);

  async function handleResendCodeAsync() {
    try {
      await authRepository.resendOtp({
        email: params.get("email") || "",
      });

      notify.success({
        message:
          "Please check your email to receive the code. If you don't see it in your inbox, please check your spam or junk folder.",
      });
    } catch (error: unknown) {
      notify.error({ message: error as string });
    }
  }

  return (
    <div className='flex justify-center mt-10 whitespace-break-spaces text-black/70'>
      {`Didn't receive a code?`}{" "}
      <span className='cursor-pointer text-red-light hover:text-red-light/70' onClick={handleResendCodeAsync}>
        Resend Code
      </span>
    </div>
  );
}
