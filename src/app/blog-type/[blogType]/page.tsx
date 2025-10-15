import React from 'react'
import blogs from '@/components/blog.json'
import { Main } from "@/components/blog/main";
const BlogCategoryPage = async ({
  params,
}: {
  params: Promise<{ blogType: string }>;
}) => {
    const resolvedParams = await params;
    const blogType = resolvedParams.blogType.trim()
    const gettingTopicBlog = blogs.filter((b) => b.topic.trim().toLowerCase() === blogType.trim().toLowerCase())
    
    if(gettingTopicBlog.length === 0 ) return (
        <div>
            Not Found Topic
        </div>
    )
  return (
    <div>
        <Main blogType={blogType}/>
    </div>
  )
}

export default BlogCategoryPage