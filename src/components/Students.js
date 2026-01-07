import React from 'react'

const Students= (props) => {
  return (
    <div>
    <div>name: {props.name}</div>
    <div>course: {props.course}</div>

    <div>batch: {props.batch}</div>
    </div>

  )
}

export default Students