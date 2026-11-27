import WrapInteractiveTabs from "@/components/InteractiveTabs/WrapInteractiveTabs";
import ArticleItem from "@/components/Items/ArticleItem";
import { ListArticlesProps } from "@/types/articles";
import React from "react";

interface ListArticlesComponentProps {
  listArticles: ListArticlesProps[];
}

const ListArticlesContent = ({ listArticles }: ListArticlesComponentProps) => {
  const renderTabContent = (tab: ListArticlesProps) => (
    <div className='list-item-articles grid grid-cols-1 xl:grid-cols-2 gap-5'>
      {tab.itemArticles.map((article, idx) => (
        <ArticleItem {...article} key={idx} />
      ))}
    </div>
  );

  return <WrapInteractiveTabs tabs={listArticles} renderTabContent={renderTabContent} layoutId='listArticles' />;
};

export default ListArticlesContent;
