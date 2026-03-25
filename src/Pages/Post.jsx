import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import axios from 'axios'

function Post() {
    const[post, setPost] = useState(null)
    const { id } = useParams()

    useEffect (() => {
      async function fetchPosts() {
        try{
          const response= await axios.get(`https://jsonplaceholder.typicode.com/posts/${id}`)
          setPost(response.data)

        } catch (error) {
          console.log("error fetching post:". error)
        }
      }
      fetchPosts()
    }, [])

  return (
    <div className='h-full'>
      <div className='w-[1170px] mx-auto mt-10'>
        {post ? (
          <div>
            <Link className='bg-gray-300 px-5 py-2 rounded-full inline-block ' to="/blog">Go Back</Link>
            <h2 className='text-4xl font-bold mt-5'>{post.little}</h2>
            <p>{post.body}</p>
          </div>
        ): (
          <p className='mt-10'>Loading post...</p>
        )}
      </div>
    </div>
  )
}

export default Post