import React, { useState } from 'react'
import { useAddPostMutation, useGetAllPostsQuery } from '../app/service/postApi';

function PostForm() {
  const [showForm , setShowForm] = useState(false);
  const [addPost , {isLoading , isError , error}] = useAddPostMutation();
  const {data: posts} = useGetAllPostsQuery();
  const [title , setTitle] = useState('');
  const [centent , setCentent] = useState('');
  const [date , setDate] = useState('');

  const hendleSubmit = async (e) => {
    e.preventDefault();
    
    try{
      await addPost({title , centent , date}).unwrap();
      setTitle("");
      setCentent("");
      setDate("");
      setShowForm(!showForm)
    } catch(error) {
      console.error('Failed to save the post: ', error);
    }
    
  }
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
  const enbleForm = () => {
     setShowForm(!showForm)
  }
  return (
    <div>
      <button onClick={() => enbleForm()} type="submit" className="p-5 py-2.5 m-4 sm:mt-6 text-sm font-medium text-center text-white bg-blue-500 rounded-lg focus:ring-4 focus:ring-primary-200 dark:focus:ring-blue-900 cursor-pointer hover:bg-blue-800">
        {showForm ? 'hide Form' : 'Show Form'}
      </button>
      {
        showForm && (
          <section className="bg-white dark:bg-gray-900 w-150">
          <div className="py-8 px-4 mx-auto max-w-2xl lg:py-16">
              <h2 className="mb-4 text-xl font-bold text-gray-900 dark:text-white">Add a new post</h2>
              <form onSubmit={hendleSubmit}>
                  <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
                      <div className="sm:col-span-2">
                          <label for="title" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Title</label>
                          <input onChange={(e)=> setTitle(e.target.value)} type="text" name="title" id="title" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500" placeholder="Type product title" required="" />
                      </div>
                      <div className="sm:col-span-2">
                          <label for="date" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Date</label>
                          <input onChange={(e) => setDate(e.target.value)} type="date" name="date" id="date" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500" placeholder="Date" required="" />
                      </div>
                      <div className="sm:col-span-2">
                          <label for="centent" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Centent</label>
                          <textarea onChange={(e)=> setCentent(e.target.value)} id="centent" rows="8" className="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500" placeholder="Your description here"></textarea>
                      </div>
                  </div>
                  <button type="submit" className="px-5 py-2.5 mt-4 sm:mt-6 text-sm font-medium text-center text-white bg-blue-500 rounded-lg focus:ring-4 focus:ring-primary-200 dark:focus:ring-blue-900 cursor-pointer hover:bg-blue-800">
                      {isLoading ? 'Add...' : 'Add post'}
                  </button>
              </form>
          </div>
      </section>
        )
      }
    </div>
  )
}

export default PostForm