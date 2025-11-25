import React, { use } from 'react'
import { useEffect,useState } from 'react';
import { useLoaderData } from 'react-router-dom';

function Github() {
  // const [data, setData] = useState([]);
  // useEffect(() => {
  //   fetch('https://api.github.com/users/rukwithreddy')
  //   .then(res => res.json())
  //   .then(data => {
  //     setData(data);
  //     console.log(data);
  //   })
  // }, [])
  const data = useLoaderData();
  
  return (
    <div className="text-center m-4 bg-blue-500 text-white p-4 rounded">
      <h1 className="text-3xl font-bold mb-4">GitHub Followers: {data.followers}</h1>
      <img src={data.avatar_url} alt="Avatar" className="w-32 h-32 rounded-full mx-auto mb-4" />
    </div>
  )
}

export default Github



export const GetGithubData = async () => {
  const res = await fetch('https://api.github.com/users/rukwithreddy');
  const data = await res.json();
  return data;
}