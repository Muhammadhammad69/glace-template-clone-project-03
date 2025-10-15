import React from "react";
import { Main } from "@/components/detailedBlogPage/main";
import blogs from "@/components/blog.json";
import { slug } from "@/utils/helperFunction";
const SingleBlog = async ({
  params,
}: {
  params: Promise<{ blog: string }>;
}) => {
  const resolvedParams = await params;
  
  const blog = blogs.filter((b) => slug(b.title) === resolvedParams.blog)[0];
  return (
    <>
      <Main blog = {blog}/>
    </>
  );
};

export default SingleBlog;
