"use client";
import { OverseasHowtoProps } from "@/types/overseasHowto";
import React, { useEffect, useRef, useState } from "react";
import HowToItem from "./Items/HowToItem";
import useWindowSize from "@/hooks/useWindowSize";

const Carousel = ({ items }: { items: OverseasHowtoProps[] }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  const { width: screenWidth } = useWindowSize();

  const updateSlides = () => {
    const slides = document.querySelectorAll(".how-to-item");
    slides.forEach((slide) => {
      slide.classList.remove(
        "active",
        "partial-ml",
        "partial-mr",
        "hidden",
        "order-1",
        "order-2",
        "order-3",
        "order-4",
      );
    });

    const currentIndex = activeIndex;
    const nextIndex = (currentIndex + 1) % items.length;
    const nextNextIndex = (currentIndex + 2) % items.length;
    const nextNextNextIndex = (currentIndex + 3) % items.length;

    if (screenWidth <= 375) {
      slides.forEach((slide, index) => {
        slide.classList.add("hidden");
        if (index === currentIndex) {
          slide.classList.remove("hidden");
        }
      });
    } else if (screenWidth >= 1280) {
      slides.forEach((slide) => slide.classList.add("active"));
    } else if (screenWidth > 768 && screenWidth < 1280) {
      slides.forEach((slide) => slide.classList.add("hidden"));
      slides[currentIndex].classList.remove("hidden");
      slides[currentIndex].classList.add("partial-ml");
      slides[currentIndex].classList.add("order-1");
      slides[nextIndex].classList.remove("hidden");
      slides[nextIndex].classList.add("active");
      slides[nextIndex].classList.add("order-2");
      slides[nextNextIndex].classList.remove("hidden");
      slides[nextNextIndex].classList.add("active");
      slides[nextNextIndex].classList.add("order-3");
      slides[nextNextNextIndex].classList.remove("hidden");
      slides[nextNextNextIndex].classList.add("partial-mr");
      slides[nextNextNextIndex].classList.add("order-4");
    } else if (screenWidth > 375 && screenWidth <= 768) {
      slides.forEach((slide) => slide.classList.add("hidden"));

      slides[currentIndex].classList.remove("hidden");
      slides[currentIndex].classList.add("partial-ml");
      slides[currentIndex].classList.add("order-1");

      slides[nextIndex].classList.remove("hidden");
      slides[nextIndex].classList.add("active");
      slides[nextIndex].classList.add("order-2");

      slides[nextNextIndex].classList.remove("hidden");
      slides[nextNextIndex].classList.add("partial-mr");
      slides[nextNextIndex].classList.add("order-3");
    }
  };

  useEffect(() => {
    updateSlides();
    // eslint-disable-next-line
  }, [activeIndex, items.length, screenWidth]);

  const handleIndicatorClick = (index: number) => {
    setActiveIndex(index);
  };

  const handleNext = () => {
    setActiveIndex((prevIndex) => (prevIndex === items.length - 1 ? 0 : prevIndex + 1));
  };

  const handlePrev = () => {
    setActiveIndex((prevIndex) => (prevIndex === 0 ? items.length - 1 : prevIndex - 1));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current - touchEndX.current > 50) {
      handleNext(); // Swipe left to next
    }

    if (touchStartX.current - touchEndX.current < -50) {
      handlePrev(); // Swipe right to previous
    }
  };

  return (
    <>
      <div
        id='indicators-carousel'
        className='relative w-full'
        data-carousel='slide'
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div className='relative overflow-hidden flex justify-center gap-[25px]'>
          {items.map((item, index) => (
            <div
              key={index}
              className={`how-to-item self-stretch duration-700 transition-transform ease-in-out bg-white-15 rounded-md`}
            >
              <HowToItem {...item} />
            </div>
          ))}
        </div>
      </div>
      {screenWidth < 1280 && (
        <div className='flex space-x-3 justify-center items-center relative'>
          {items.map((_, index) => (
            <button
              key={index}
              type='button'
              className={`w-3 h-3 rounded-full ${activeIndex === index ? "bg-red" : "bg-white-70"}`}
              aria-current={activeIndex === index}
              aria-label={`Slide ${index + 1}`}
              onClick={() => handleIndicatorClick(index)}
              data-carousel-slide-to={index}
            ></button>
          ))}
        </div>
      )}
    </>
  );
};

export default Carousel;
