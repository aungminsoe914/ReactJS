import React, { Component } from 'react'

export class Book extends Component {
  render() {
    return (
      <div className='book'>
        <h1>{this.props.title}</h1>
        <p>Auther : {this.props.author}</p>
        <p>Price : {this.propsprice}</p>
    </div>
    )
  }
}

export default Book