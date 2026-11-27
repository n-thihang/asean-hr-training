import { Tag } from "./tag";

export type ArticleProps = {
  id: number;
  urlImg: string;
  title: string;
  subTitle: string;
  description?: string;
  tag?: Tag[];
  createAt: Date;
};

export type ListArticlesProps = {
  id: string;
  label: string;
  itemArticles: ArticleProps[];
  typeData: string;
};

export type RecruitmentDetailsProps = {
  id: string;
  label: string;
  // itemRecruitment: React.ReactNode;
};
