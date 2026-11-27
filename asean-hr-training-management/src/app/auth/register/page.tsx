import Link from "next/link";
import Image from "next/image";
import { RegisterForm } from "./components";

export default function RegisterPage() {
  return (
    <div className='flex flex-col items-center justify-center w-full min-h-screen bg-[#F1F0F0]'>
      <div className='px-10 py-[60px] rounded-md w-[600px] overflow-hidden shadow-[0_1px_10px_0_rgb(0_0_0/3%)] bg-white/80 my-9'>
        <div className='relative mx-auto w-60 h-[45.66px] mb-10'>
          <Image src='/logo-pasona.png' alt='logo-pasona' fill className='object-cover w-full h-full' />
        </div>
        <h2 className='text-black/70 text-2xl font-semibold mb-2.5'>Welcome to Pasona </h2>
        <h3 className='text-black/70 text-base mb-4'>Please register to login</h3>
        <RegisterForm />
        <div className='flex justify-center whitespace-break-spaces mt-10 text-black/70'>
          Already have an account?{" "}
          <Link className='text-red-light hover:text-red-light/70' href={"/auth/login"}>
            Login to Account
          </Link>
        </div>
      </div>
    </div>
  );
}
