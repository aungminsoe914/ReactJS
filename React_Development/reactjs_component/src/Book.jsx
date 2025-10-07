import PropTypes from 'prop-types'
import React, { Component } from 'react'

export class Book extends Component {
  static propTypes = {
    title:PropTypes.string,
    author:PropTypes.string,
    price:PropTypes.number
  }

  render() {
    return (
    <div className='book'>
        <h1>{this.props.title}</h1>
        <p>Auther : {this.props.author}</p>
        <p>Price : {this.props.price}</p>
    </div>
    )
  }
}

export default Book