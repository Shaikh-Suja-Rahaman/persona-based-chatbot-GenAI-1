import { title } from 'process';
import React from 'react'

const BlogPost = async ({params} : {params:Promise<{slug:string}>}) => {


  const posts = [
    {
      id:1,
      title: "post 1",
      body: "post 1 body"
    },
    {
      id:2,
      title :"post 2",
      body: "post 2 body",
    }
  ]

  return (
    <div>
      <h1>BlogPost</h1>
      <div>{posts.map((post) => {
        return(
          <div>
            <a href={`/blog/${post.id}`}>
              <h2>{post.title}</h2>
            </a>
            <p>{post.body}</p>
          </div>
        )
        })}</div>
    </div>

  )
}

export default BlogPost;