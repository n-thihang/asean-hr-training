import React, { Suspense } from "react";
import { ResetPasswordForm } from "./components";
import Image from "next/image";
import Link from "next/link";
import { FaChevronLeft } from "react-icons/fa";

export default function ResetPasswordPage() {
  return (
    <div className='flex flex-col items-center justify-center w-full min-h-screen bg-[#F1F0F0]'>
      <div className='px-10 py-[60px] rounded-md w-[600px] overflow-hidden shadow-[0_1px_10px_0_rgb(0_0_0/3%)] bg-white/80'>
        <div className='relative mx-auto w-60 h-[45.66px] mb-10'>
          <Image src='/logo-pasona.png' alt='logo-pasona' fill className='object-cover w-full h-full' />
        </div>
        <h2 className='text-black/70 text-2xl font-semibold mb-2.5'>Reset password</h2>
        <h3 className='text-black/70 text-base mb-4 leading-[23.17px]'>
          Your new password must be different from previous used passwords
        </h3>
        <Suspense>
          <ResetPasswordForm />
        </Suspense>
        <Link
          className='flex items-center justify-center mt-10 text-red-light hover:text-red-light/70 whitespace-break-spaces'
          href={"/auth/login"}
        >
          <FaChevronLeft /> Back to Login
        </Link>
      </div>
    </div>
  );
}
