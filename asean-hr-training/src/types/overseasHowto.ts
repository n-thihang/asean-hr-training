import { Tag } from "./tag";

export type OverseasHowtoProps = {
  id?: number;
  image?: string;
  title: string;
  subTitle?: string;
  description?: string;
  tag?: Tag[];
  dueDate?: string;
};
