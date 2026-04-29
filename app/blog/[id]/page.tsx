import React from 'react'

const SingleArticlePage = async ({params} : {params:Promise<{id:string}>}) => {

  // const num:Number = 0;
  const {id} = await params;
  console.log(id);

  return (
    <div>SingleArticlePage: {id}</div>
  )
}

export default SingleArticlePage