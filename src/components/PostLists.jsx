import React from 'react'
import { useGetAllPostsQuery } from '../app/service/postApi'
import PostItem from './PostItem';
import PostForm from './PostForm';

function PostLists() {

  const {data:posts , isLoading ,isSuccess , isError , error} = useGetAllPostsQuery();



  if(isLoading){
    return (
      <svg className="mr-3 size-5 animate-spin" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
      </svg>
    );
  }

  if (isError) {
    return (
      <div className="p-4 mb-4 text-sm text-red-600 bg-red-100 rounded" role="alert">
        <span className="font-medium">
          {error?.data?.message || error?.error || 'Failed to load posts'}
        </span>
      </div>
    );
  }

  return (
      <div className="flex flex-col items-center justify-center p-4">
        <PostForm />
        {posts.map((post) => (
          <PostItem key={post.id} post = {post} />
        )
        )}
    </div>
  )
}

export default PostLists