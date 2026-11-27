"use client";

import { authRepository } from "@/repositories/auth/auth.repository";
import { setUser } from "@/stores/slices/auth-slice";
import { Verify2FARequest } from "@/types/auth";
import { isNullOrEmpty } from "@/utils/string-helper";
import { Label } from "@components/label";
import { useAppDispatch, useErrorMessage, useForm } from "@hooks/*";
import { NotificationContext } from "@providers/notification/notification-provider";
import { Alert, Button, Form, Input, Modal } from "antd";
import Image from "next/image";
import { useContext, useState } from "react";

interface IOtpVerificationModalProps {
  isShow: boolean;
  onClose: () => void;
}

export default function OtpVerificationModal({ isShow, onClose }: IOtpVerificationModalProps) {
  const [form, rule] = useForm(Verify2FARequest);

  const dispatch = useAppDispatch();
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const { notify } = useContext(NotificationContext);
  const { errorMessage, setFormErrors } = useErrorMessage(form);

  async function handleVerifyOtpAsync({ otp }: Verify2FARequest) {
    setIsLoading(true);
    try {
      const { accessToken } = await authRepository.verify2FA({ otp });
      dispatch(setUser({ accessToken }));

      setIsLoading(false);
      notify.success({ message: "Login successfully!" });
    } catch (error) {
      setIsLoading(false);
      setFormErrors(error);
    }
  }

  const otp = Form.useWatch("otp", form);

  return (
    <Modal open={isShow} footer={[,]} width={600} centered closable={false}>
      <div className='relative mx-auto w-60 h-[45.66px] my-10'>
        <Image src='/logo-pasona.png' alt='logo-pasona' fill className='object-cover w-full h-full' />
      </div>
      <h2 className='text-black/70 text-2xl font-semibold mb-2.5'>OTP Verification</h2>
      <h3 className='text-black/70 text-base mb-4 leading-[23.17px]'>
        Please enter the 6 Digit Code send to email abcd@gmail.com
      </h3>
      <Form size='large' form={form} onFinish={handleVerifyOtpAsync} autoComplete='off'>
        <Form.Item name='otp' rules={[rule]} style={{ marginBottom: 16 }} trigger='onSubmit'>
          <div>
            <Label required>OTP</Label>
            <div className='custom-otp'>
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
          </div>
        </Form.Item>
        {!isNullOrEmpty(errorMessage) ? (
          <div className='mb-4'>
            <Alert message={errorMessage} type='error' />
          </div>
        ) : (
          <></>
        )}
        <div className='flex gap-4'>
          <Button
            htmlType='button'
            onClick={onClose}
            className='w-full !border-2 !rounded-md !border-red-light hover:brightness-110 !h-auto !py-[9px]'
          >
            <span className='font-semibold text-red-light/90 !text-base'>Cancel</span>
          </Button>
          <Button
            loading={isLoading}
            type='primary'
            htmlType='submit'
            disabled={!!Verify2FARequest?.safeParse({ otp: otp })?.error}
            className='w-full !border-none !rounded-md !bg-red-light hover:brightness-110 !h-auto !py-[9px] disabled:!bg-gray-400'
          >
            <span className='font-semibold text-white/90 !text-base'>Verify Code</span>
          </Button>
        </div>
      </Form>
    </Modal>
  );
}
