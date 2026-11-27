"use client";

import { authRepository } from "@/repositories/auth/auth.repository";
import { CreateResetPasswordRequest } from "@/types/auth";
import { isNullOrEmpty } from "@/utils/string-helper";
import { Label } from "@components/label";
import { useErrorMessage, useForm } from "@hooks/*";
import { NotificationContext } from "@providers/notification/notification-provider";
import { Alert, Button, Form, Input } from "antd";
import { useContext, useState } from "react";
import { CiMail } from "react-icons/ci";

export function ForgotPasswordForm() {
  const [form, rule] = useForm(CreateResetPasswordRequest);

  const [isLoading, setIsLoading] = useState<boolean>(false);

  const { notify } = useContext(NotificationContext);
  const { errorMessage, setFormErrors } = useErrorMessage(form);

  async function handleForgotPasswordAsync(values: CreateResetPasswordRequest) {
    setIsLoading(true);
    try {
      await authRepository.createResetPassword(values);

      notify.success({ message: "Please check your email to reset the password!" });
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
      setFormErrors(error);
    }
  }

  return (
    <Form size='large' form={form} onFinish={handleForgotPasswordAsync} autoComplete='off'>
      <Form.Item name='email' rules={[rule]} style={{ marginBottom: 16 }}>
        <div>
          <Label required>Email</Label>
          <Input
            prefix={<CiMail className='mr-3 text-center text-black/70' />}
            placeholder='Email'
            className='!rounded-md !py-[8px] !text-black/70 !border-[#e9e9e9]'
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
        <span className='font-semibold text-white/90 !text-base'>Send</span>
      </Button>
    </Form>
  );
}
