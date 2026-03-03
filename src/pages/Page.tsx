import React from 'react'
import { useParams } from 'react-router-dom';

const Page = () => {
    const params = useParams();
    console.log(params);
  return (
    <div>
      i ma page only {params.id}
    </div>
  )
}

export default Page
