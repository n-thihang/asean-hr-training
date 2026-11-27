import React from "react";

type DotItemProps = {
  textItem: string;
};

const DotItem: React.FC<DotItemProps> = ({ textItem }) => {
  return (
    <div className='flex items-center gap-2.5 text-lg text-white-80'>
      <svg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 14 14' fill='none'>
        <circle cx='7' cy='7' r='7' fill='#8A0207' />
      </svg>
      <p>{textItem}</p>
    </div>
  );
};

export default DotItem;
