"use client";
import React, { ReactNode, useState } from "react";
import Button from "./Button";
import { gaps } from "@/colors";

interface ShowMoreLessProps {
  initialCount?: number;
  loadMoreCount?: number;
  children: ReactNode;
  containerClassName?: string;
}

const ShowMoreLess: React.FC<ShowMoreLessProps> = ({
  initialCount = 3,
  loadMoreCount = 3,
  children,
  containerClassName,
}) => {
  const [visibleCount, setVisibleCount] = useState(initialCount);

  const handleShowMore = () => {
    setVisibleCount((prevCount) => prevCount + loadMoreCount);
  };

  const handleShowLess = () => {
    setVisibleCount(initialCount);
  };

  const childrenArray = React.Children.toArray(children);
  const isOverflowing = childrenArray.length > visibleCount;

  return (
    <div className={`flex flex-col justify-center items-center ${gaps.section}`}>
      <div className={containerClassName}>{childrenArray.slice(0, visibleCount)}</div>
      <div className='job-show-more flex flex-row gap-5'>
        {isOverflowing && <Button title='もっと見る' size='large' onClick={handleShowMore} />}
        {visibleCount > initialCount && <Button title='少なく見る' size='large' onClick={handleShowLess} />}
      </div>
    </div>
  );
};

export default ShowMoreLess;
