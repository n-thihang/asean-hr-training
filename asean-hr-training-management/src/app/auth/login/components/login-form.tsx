"use client";

import { LoginRequest } from "@/types/auth";
import { isNullOrEmpty } from "@/utils/string-helper";
import { Label } from "@components/label";
import { useErrorMessage, useForm } from "@hooks/*";
import { AuthContext } from "@providers/auth/auth-provider";
import { Alert, Button, Form, Input } from "antd";
import Link from "next/link";
import { useContext } from "react";
import { CiMail } from "react-icons/ci";
import { HiOutlineEye } from "react-icons/hi";
import { HiOutlineEyeSlash } from "react-icons/hi2";
import { SlLock } from "react-icons/sl";

export function LoginForm() {
  const [form, rule] = useForm(LoginRequest);

  const { isLoginLoading, login } = useContext(AuthContext);
  const { errorMessage, setFormErrors } = useErrorMessage(form);

  async function handleLoginAsync(values: LoginRequest) {
    try {
      if (login) {
        await login(values);
      }
    } catch (error) {
      setFormErrors(error);
    }
  }

  return (
    <Form size='large' form={form} onFinish={handleLoginAsync} autoComplete='off'>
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
      <Form.Item name='password' rules={[rule]} style={{ marginBottom: 16 }}>
        <div>
          <Label required>Password</Label>
          <Input.Password
            prefix={<SlLock className='mr-3 text-center text-black/70' />}
            placeholder='Password'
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
          />
        </div>
      </Form.Item>
      <div className='flex justify-end mb-4'>
        <Link className='text-base text-red-light/70 hover:text-red-light' href={"/auth/forgot-password"}>
          Forgot password?
        </Link>
      </div>
      {!isNullOrEmpty(errorMessage) ? (
        <div className='mb-4'>
          <Alert message={errorMessage} type='error' />
        </div>
      ) : (
        <></>
      )}
      <Button
        loading={isLoginLoading}
        type='primary'
        htmlType='submit'
        className='w-full !border-none !rounded-md !bg-red-light hover:brightness-110 !h-auto !py-[9px]'
      >
        <span className='font-semibold text-white/90 !text-base'>LOGIN</span>
      </Button>
    </Form>
  );
}
