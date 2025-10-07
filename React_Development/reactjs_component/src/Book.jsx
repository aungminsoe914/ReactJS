import React from 'react'
import PropTypes from 'prop-types'

const Book = props => {
  return (
    <div className='book'>
      <h1>{props.title}</h1>
      <p>{props.author}</p>
      <p>{props.price}</p>
    </div>
  )
}

Book.propTypes = {
  title:PropTypes.string,
  author:PropTypes.string,
  price:PropTypes.number
}

export default Book