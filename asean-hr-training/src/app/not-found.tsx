"use client";
import React from "react";
import Button from "@/components/Button/Button";
import { Metadata } from "next";
import { useRouter } from "next/navigation";

export const metadata: Metadata = {
  title: "ASEAN.Pasona | Not Found",
};

const NotFound = () => {
  const router = useRouter();
  const handledGoHome = () => {
    router.push("/");
  };
  return (
    <>
      <section id='not-found' className='relative bg-black-95 pd-content flex justify-center items-center h-screen'>
        <div className='container mx-auto'>
          <div className='flex flex-col text-center gap-6'>
            <p className='text-white-90 text-6xl md:text-8xl xl:text-[100px] font-bold tracking-[-0.5px]'>404</p>
            <div className='not-found-text flex flex-col gap-5 justify-center items-center'>
              <p className='text-white-85 text-3xl md:text-4xl xl:text-5xl font-bold tracking-[0.25px]'>
                Page Not Found
              </p>
              <p className='text-white-80 text-base md:text-lg xl:text-xl max-w-[460px]'>
                Maybe the page you&apos;re looking for is not found or never existed.
              </p>
              <Button title='GO HOME' size='large' onClick={handledGoHome} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default NotFound;
