import React from 'react'

function FormPage() {
  return (
    <div className='container'>
        <form >
          <div className='mb-3'>
            <label>Name:</label>
            <input type='text' placeholder='enter the name'></input>
            </div>
            <br></br>
          <div className='mb-3'>

            <label>Department:</label>
            <input type='text' placeholder='enter the dept'></input>
            </div><br></br>
          <div className='mb-3'>

            <label>CGPA:</label>
            <input type='number' placeholder='enter the cgpa'></input>
            </div>
        </form>
    </div>
  )
}

export default FormPage;