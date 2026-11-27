import { texts } from "@/colors";
import Button from "@/components/Button/Button";
import ConsultationServiceItem from "@/components/Items/ConsultationServiceItem";
import { csData } from "@/data/data";
import React from "react";

const ConsultationService = () => {
  return (
    <section id='consultation-service' className='bg-black-95 pd-content'>
      <div className='container mx-auto'>
        <div className='wp-cs flex flex-col gap-5'>
          <div className='consultation-service-content flex flex-col gap-2.5'>
            <p className={`${texts.text1}`}>ベトナムで働きたい日本人のための無料相談窓口</p>
            <p className={`${texts.text2}`}>「WORK and LIFE in VIETNAM 就職生活相談サービス」</p>
            <p className={`${texts.text3}`}>「ベトナムで働いてみたいけれど、分からないことが多くて不安」</p>
          </div>
          <div className='grid lg:grid-cols-2 gap-5'>
            <div className='flex flex-col gap-3.5 bg-white-15 rounded-md px-3 py-15px lg:px-[25px] lg:py-5'>
              <p className={`${texts.text3}`}>「ベトナムで働いてみたいけれど、分からないことが多くて不安」</p>
              <div className='flex flex-wrap items-center gap-4 lg:gap-5'>
                {csData.map((data, idx) => {
                  return <ConsultationServiceItem {...data} key={idx} />;
                })}
              </div>
            </div>
            <div className='flex flex-col gap-3.5 bg-white-15 rounded-md px-3 py-15px lg:px-[25px] lg:py-5'>
              <p className={`${texts.text3}`}>
                A Japanese representative in Vietnam will answer your questions free of charge.
              </p>
              <div className='flex flex-wrap items-center gap-4 lg:gap-5'>
                <Button title='サービスの詳細を見る' size='large' className='grow sm:grow-0 justify-center' />
                <Button title='無料相談お申込みフォームへ' size='large' className='grow sm:grow-0 justify-center' />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConsultationService;
