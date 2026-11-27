"use client";
import Title from "@/components/Title";
import React from "react";
import ListArticlesContent from "./ListArticlesContent";
import { listArticles } from "@/data/data";

const ListArticles = () => {
  return (
    <section id='search-section' className='bg-black-95 pd-content'>
      <div className='container mx-auto'>
        <div className='flex flex-col gap-5'>
          <Title title='テーマから求人を探す' />
          <ListArticlesContent listArticles={listArticles} />
        </div>
      </div>
    </section>
  );
};

export default ListArticles;
