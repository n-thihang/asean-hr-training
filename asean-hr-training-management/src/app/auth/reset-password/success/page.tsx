import Link from "next/link";
import Image from "next/image";
import React from "react";
import { Button } from "antd";

export default function ResetPasswordSuccessfullyPage() {
  return (
    <div className='flex flex-col items-center justify-center w-full min-h-screen bg-[#F1F0F0]'>
      <div className='px-10 py-[60px] rounded-md w-[600px] overflow-hidden shadow-[0_1px_10px_0_rgb(0_0_0/3%)] bg-white/80'>
        <div className='relative mx-auto w-60 h-[45.66px] mb-10'>
          <Image src='/logo-pasona.png' alt='logo-pasona' fill className='object-cover w-full h-full' />
        </div>
        <h2 className='text-black/70 text-2xl font-semibold mb-2.5'>Successful pasword reset!</h2>
        <h3 className='text-black/70 text-base mb-4 leading-[23.17px]'>
          Your can now use your new password to login to your account
        </h3>
        <Link href={"/auth/login"}>
          <Button
            type='primary'
            htmlType='button'
            className='w-full !border-none !rounded-md !bg-red-light hover:brightness-110 !h-auto !py-[9px]'
          >
            <span className='font-semibold text-white/90 !text-base'>Login</span>
          </Button>
        </Link>
      </div>
    </div>
  );
}
