import PropTypes from 'prop-types'
import React, { Component } from 'react'

export class Book extends Component {
  static propTypes = {}

  render() {
    return (
      <div className='book'>
        <h1>{this.props.title}</h1>
        <p>{this.props.author}</p>
        <p>{this.props.price}</p>
      </div>
    )
  }
}
Book.defaultProps={
  title:'ချစ်လျက်နဲ့၀ေးခဲ့ပြီ',
  author:'unknown',
  price:'unknown'
}

Book.propTypes = {
  title:PropTypes.string,
  author:PropTypes.string,
  price:PropTypes.number
}


export default Book