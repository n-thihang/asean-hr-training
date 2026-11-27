import Image from "next/image";
import Link from "next/link";
import { LoginForm } from "./components";

export default function LoginPage() {
  return (
    <div className='flex flex-col items-center justify-center w-full min-h-screen bg-[#F1F0F0]'>
      <div className='px-10 py-[60px] rounded-lg w-[600px] overflow-hidden shadow-[0_1px_10px_0_rgb(0_0_0/3%)] bg-white/80'>
        <div className='flex flex-col items-center gap-4 mb-10'>
          <h2 className='text-black/70 text-xl font-medium'>Welcome to</h2>
          <div className='relative mx-auto w-60 h-[45.66px]'>
            <Image src='/logo-pasona.png' alt='logo-pasona' fill className='object-cover w-full h-full' />
          </div>
          <h3 className='text-black/70 text-base text-center leading-[23.17px]'>
            Log in to get in the moment updates on the things
            <br />
            that interest you
          </h3>
        </div>
        <LoginForm />
        <div className='flex justify-center whitespace-break-spaces mt-10 text-black/70'>
          {`Don't have an account?`}{" "}
          <Link className='text-red-light hover:text-red-light/70' href={"/auth/register"}>
            Create Account
          </Link>
        </div>
      </div>
    </div>
  );
}
