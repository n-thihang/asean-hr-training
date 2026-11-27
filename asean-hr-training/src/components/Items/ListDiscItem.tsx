import { texts } from "@/colors";
import React from "react";

type ListDiscItemProps = {
  items: string[];
};

const ListDiscItem: React.FC<ListDiscItemProps> = ({ items }) => {
  return (
    <ul className={`${texts.textContent} list-disc custom-list ml-4`}>
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
};

export default ListDiscItem;
