import React from 'react'
import { useGetAllPostsQuery } from '../app/service/postApi'

function PostLists() {

  const {data:posts , isLoading ,isSuccess , isError , error} = useGetAllPostsQuery();



  if(isLoading){
    <svg class="mr-3 size-5 animate-spin ..." viewBox="0 0 24 24">
      Loading
    </svg>
  }else if(isError){
    <div class="p-4 mb-4 text-sm text-fg-danger-strong rounded-base bg-danger-soft" role="alert">
      <span class="font-medium">{error}</span>
    </div>
  }

  return (
    <div>PostLists</div>
  )
}

export default PostLists