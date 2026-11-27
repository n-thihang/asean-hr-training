"use client";

import { authRepository } from "@/repositories/auth/auth.repository";
import { RegisterFormObject } from "@/types/auth";
import { isNullOrEmpty } from "@/utils/string-helper";
import { Label } from "@components/label";
import { Gender } from "@enums/*";
import { useErrorMessage, useForm } from "@hooks/*";
import { NotificationContext } from "@providers/notification/notification-provider";
import { Alert, Button, Checkbox, DatePicker, Form, Input, Select } from "antd";
import dayjs from "dayjs";
import { useRouter } from "next/navigation";
import { useContext, useState } from "react";
import { CiMail } from "react-icons/ci";
import { HiOutlineEye } from "react-icons/hi";
import { HiOutlineEyeSlash } from "react-icons/hi2";
import { SlLock } from "react-icons/sl";

export function RegisterForm() {
  const router = useRouter();
  const [form, rule] = useForm(RegisterFormObject);

  const [isLoading, setIsLoading] = useState<boolean>(false);

  const { notify } = useContext(NotificationContext);
  const { errorMessage, setFormErrors } = useErrorMessage(form);

  async function handleRegisterAsync(values: RegisterFormObject) {
    setIsLoading(true);
    try {
      const { dateOfBirth, firstName, lastName, gender, phoneNumber } = values;
      const { email, password } = values;

      await authRepository.register({
        userAccount: {
          dateOfBirth,
          firstName,
          lastName,
          gender,
          phoneNumber,
        },
        userLogin: {
          email,
          password,
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } as any,
      });

      notify.success({
        message: "Thank you for your registration! Please check your email for a OTP to verify your email address.",
      });
      setIsLoading(false);
      router.push(`/auth/verify-email?email=${email}`);
    } catch (error) {
      setIsLoading(false);
      setFormErrors(error);
    }
  }

  return (
    <Form size='large' form={form} onFinish={handleRegisterAsync} autoComplete='off'>
      <div className='grid grid-cols-2 gap-5 mb-4 ant-form-item'>
        <Form.Item name='firstName' rules={[rule]} style={{ marginBottom: 0 }}>
          <div>
            <Label required>First Name</Label>
            <Input placeholder='First name' className='!rounded-md !py-[8px] !text-black/70 !border-[#e9e9e9]' />
          </div>
        </Form.Item>
        <Form.Item name='lastName' rules={[rule]} style={{ marginBottom: 0 }}>
          <div>
            <Label required>Last Name</Label>
            <Input placeholder='Last name' className='!rounded-md !py-[8px] !text-black/70 !border-[#e9e9e9]' />
          </div>
        </Form.Item>
      </div>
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
      <Form.Item name='phoneNumber' rules={[rule]} style={{ marginBottom: 16 }}>
        <div>
          <Label>Phone number</Label>
          <Input placeholder='Phone number' className='!rounded-md !py-[8px] !text-black/70 !border-[#e9e9e9]' />
        </div>
      </Form.Item>
      <div className='grid grid-cols-2 gap-5 mb-4 ant-form-item'>
        <Form.Item name='gender' rules={[rule]} style={{ marginBottom: 0 }}>
          <div>
            <Label>Gender</Label>
            <Select
              placeholder='Select your gender'
              className='!text-black/70 !h-auto [&>.ant-select-selector]:!border-[#e9e9e9] [&>.ant-select-selector]:!rounded-md [&>.ant-select-selector]:!py-[1px]'
              options={[
                { value: Gender.Female, label: "Female" },
                { value: Gender.Male, label: "Male" },
              ]}
              onChange={(value) => form.setFieldValue("gender", value)}
            />
          </div>
        </Form.Item>
        <Form.Item name='dateOfBirth' style={{ marginBottom: 0 }}>
          <div>
            <Label>Birthday</Label>
            <DatePicker
              placeholder='dd/mm/yyyy'
              className='!rounded-md !py-[8px] !text-black/70 !border-[#e9e9e9] w-full'
              format={"DD/MM/YYYY"}
              onChange={(date) => form.setFieldValue("dateOfBirth", date)}
              maxDate={dayjs(new Date())}
            />
          </div>
        </Form.Item>
      </div>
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
      <Form.Item
        name='password_confirm'
        rules={[
          rule,
          ({ getFieldValue }) => ({
            validator(_, value) {
              if (!value || getFieldValue("password") === value) {
                return Promise.resolve();
              }
              return Promise.reject(new Error("The confirmation password that you entered do not match!"));
            },
          }),
        ]}
        style={{ marginBottom: 16 }}
      >
        <div>
          <Label required>Confirm Password</Label>
          <Input.Password
            prefix={<SlLock className='mr-3 text-center text-black/70' />}
            placeholder='Confirm password'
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
      <Form.Item
        name='termsAndConditions'
        valuePropName='checked'
        rules={[
          () => ({
            validator(_, value) {
              if (value !== null && value !== undefined && value === true) {
                return Promise.resolve();
              }
              return Promise.reject(new Error("Please agree all terms and conditions before creating an account"));
            },
          }),
        ]}
        style={{ marginBottom: 16 }}
      >
        <Checkbox>
          <span className='text-sm text-black/70'>
            Agree with <span className='text-black/90'>Term & Conditons</span>
          </span>
        </Checkbox>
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
        <span className='font-semibold text-white/90 !text-base'>Create Account</span>
      </Button>
    </Form>
  );
}
