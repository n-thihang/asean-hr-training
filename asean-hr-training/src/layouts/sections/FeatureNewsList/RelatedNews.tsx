import { gaps } from "@/colors";
import ArticleItem from "@/components/Items/ArticleItem";
import Title from "@/components/Title";
import { relatedNews } from "@/data/data";
import React from "react";

const RelatedNews = () => {
  return (
    <section id='related-news' className='bg-black-95 pd-content'>
      <div className='container mx-auto'>
        <div className={`flex flex-col ${gaps.section}`}>
          <Title title='あわせて読みたい関連記事' />

          <div className='list-item-articles grid grid-cols-1 xl:grid-cols-2 gap-5'>
            {relatedNews.map((relatedItem, idx) => (
              <ArticleItem {...relatedItem} key={idx} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default RelatedNews;
