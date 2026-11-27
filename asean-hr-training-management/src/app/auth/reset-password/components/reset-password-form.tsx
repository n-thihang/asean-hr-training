"use client";

import { authRepository } from "@/repositories/auth/auth.repository";
import { ProcessResetPasswordRequest } from "@/types/auth";
import { isNullOrEmpty } from "@/utils/string-helper";
import { Label } from "@components/label";
import { useErrorMessage, useForm } from "@hooks/*";
import { NotificationContext } from "@providers/notification/notification-provider";
import { Alert, Button, Form, Input } from "antd";
import { useRouter, useSearchParams } from "next/navigation";
import { useContext, useEffect, useRef, useState } from "react";
import { HiOutlineEye } from "react-icons/hi";
import { HiOutlineEyeSlash } from "react-icons/hi2";
import { SlLock } from "react-icons/sl";

export function ResetPasswordForm() {
  const params = useSearchParams();
  const router = useRouter();
  const [form, rule] = useForm(ProcessResetPasswordRequest);

  const [isLoading, setIsLoading] = useState<boolean>(false);

  const { notify } = useContext(NotificationContext);
  const { errorMessage, setFormErrors } = useErrorMessage(form);

  const isMounted = useRef(false);

  useEffect(() => {
    if (notify && params && router) {
      isMounted.current = true;
    }

    const handleValidateResetPasswordTokenAsync = async () => {
      try {
        if (!isMounted) return;
        const result = await authRepository.validateResetPasswordToken({
          token: params.get("token") || "",
        });
        if (result === false) throw "";
      } catch {
        notify.error({
          message: "Reset password token is invalid! You will be redirected to login page!",
          onClose: () => router.push("/auth/login"),
        });
      }
    };

    handleValidateResetPasswordTokenAsync();

    return () => {
      isMounted.current = false;
    };
  }, [notify, params, router]);

  async function handleForgotPasswordAsync(values: ProcessResetPasswordRequest) {
    setIsLoading(true);
    try {
      await authRepository.processResetPassword(values);

      setIsLoading(false);
      notify.success({ message: "Reset password successfully!" });
      router.push("/auth/reset-password/success");
    } catch (error) {
      setIsLoading(false);
      setFormErrors(error);
    }
  }

  return (
    <Form size='large' form={form} onFinish={handleForgotPasswordAsync} autoComplete='off'>
      <Form.Item name='token' initialValue={params.get("token")} noStyle></Form.Item>
      <Form.Item name='password' rules={[rule]} style={{ marginBottom: 16 }}>
        <div>
          <Label required>New Password</Label>
          <Input.Password
            prefix={<SlLock className='mr-3 text-center text-black/70' />}
            placeholder='New password'
            iconRender={(visible) => (
              <span>
                {visible ? (
                  <HiOutlineEye className='text-[#e6e6e6]' />
                ) : (
                  <HiOutlineEyeSlash className='text-[#e6e6e6]' />
                )}
              </span>
            )}
            className='!rounded-md !py-[8px] !text-black/70 !border-[#e9e9e9]'
            onChange={(e) => form.setFieldValue("password", e.target.value)}
          />
        </div>
      </Form.Item>
      <Form.Item
        name='password_confirm'
        rules={[
          rule,
          ({ getFieldValue }) => ({
            validator(_, value) {
              if (!value || getFieldValue("password") === value) {
                return Promise.resolve();
              }
              return Promise.reject(new Error("The confirm password that you entered do not match!"));
            },
          }),
        ]}
        style={{ marginBottom: 16 }}
      >
        <div>
          <Label required>Confirm New Password</Label>
          <Input.Password
            prefix={<SlLock className='mr-3 text-center text-black/70' />}
            placeholder='Confirm new password'
            iconRender={(visible) => (
              <span>
                {visible ? (
                  <HiOutlineEye className='text-[#e6e6e6]' />
                ) : (
                  <HiOutlineEyeSlash className='text-[#e6e6e6]' />
                )}
              </span>
            )}
            className='!rounded-md !py-[8px] !text-black/70 !border-[#e9e9e9]'
            onChange={(e) => form.setFieldValue("password_confirm", e.target.value)}
          />
        </div>
      </Form.Item>
      {!isNullOrEmpty(errorMessage) ? (
        <div className='mb-4'>
          <Alert message={errorMessage} type='error' />
        </div>
      ) : (
        <></>
      )}
      <Button
        loading={isLoading}
        type='primary'
        htmlType='submit'
        className='w-full !border-none !rounded-md !bg-red-light hover:brightness-110 !h-auto !py-[9px]'
      >
        <span className='font-semibold text-white/90 !text-base'>Reset Password</span>
      </Button>
    </Form>
  );
}
