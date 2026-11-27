"use client";

import { authRepository } from "@/repositories/auth/auth.repository";
import { VerifyRequest } from "@/types/auth";
import { isNullOrEmpty } from "@/utils/string-helper";
import { Label } from "@components/label";
import { useErrorMessage, useForm } from "@hooks/*";
import { NotificationContext } from "@providers/notification/notification-provider";
import { Alert, Button, Form, Input } from "antd";
import { useSearchParams } from "next/navigation";
import { useContext, useState } from "react";

export function VerifyEmailForm() {
  const [form, rule] = useForm(VerifyRequest);
  const params = useSearchParams();

  const [isLoading, setIsLoading] = useState<boolean>(false);

  const { notify } = useContext(NotificationContext);
  const { errorMessage, setFormErrors } = useErrorMessage(form);

  async function handleVerifyCodeAsync({ otp, email }: VerifyRequest) {
    setIsLoading(true);
    try {
      await authRepository.verify({ otp, email });

      notify.success({ message: "Verify your email successfully! You will be redirected to login page!" });
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
      setFormErrors(error);
    }
  }

  const otp = Form.useWatch("otp", form);

  return (
    <Form size='large' form={form} onFinish={handleVerifyCodeAsync} autoComplete='off'>
      <Form.Item name='email' initialValue={params.get("email")} noStyle></Form.Item>
      <Form.Item name='otp' rules={[rule]} style={{ marginBottom: 16 }} trigger='onSubmit'>
        <div className='custom-otp'>
          <Label required>OTP</Label>
          <Input.OTP
            length={6}
            formatter={(value) => {
              if (value.length > 0 && value.length <= 6) {
                form.setFieldValue("otp", value.trim());
              }
              return value;
            }}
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
        disabled={!!VerifyRequest?.safeParse({ otp: otp })?.error}
        className='w-full !border-none !rounded-md !bg-red-light hover:brightness-110 !h-auto !py-[9px]'
      >
        <span className='font-semibold text-white/90 !text-base'>Verify Code</span>
      </Button>
    </Form>
  );
}
