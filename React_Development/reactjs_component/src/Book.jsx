import React from 'react'

const Book = ({title,author,price}) => {
  return (
    <div className='book'>
        <h1>{title}</h1>
        <p>Auther : {author}</p>
        <p>Price : {price}</p>
    </div>
  )
}

export default Book