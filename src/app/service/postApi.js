import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const postApi = createApi({
  reducerPath: 'postApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'http://localhost:5000/',
  }),

  endpoints: (builder) => {
      return {
        getAllPosts: builder.query({
          query: () => 'posts',
          providesTags: ['Posts'],
        }),

        addPost: builder.mutation({
          query: (post) => ({
              url: '/posts',
              method: 'POST',
              body: post
          }) ,
          invalidatesTags: ['Posts'],
        }),

        updatePost: builder.mutation({
          query: (post) =>{
            const { id , ...body} = post;
            return{
                url:`posts/${id}`,
                method: 'PUT',
                body
            }
          }
        })
      }
  },
});

export const { useGetAllPostsQuery , useAddPostMutation} = postApi;