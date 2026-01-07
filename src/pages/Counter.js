
import { Link, Outlet } from 'react-router-dom'


    import React, { useState } from 'react'

function Counter() {
    const[count,setCount]=useState(0)
    const increment=()=>{
        setCount(count+1);
    }
    const decrement=()=>{
        setCount(count-1);
    }
    const themeStyle={
        backgroundColor :'#9E26B6'
        


    }
    const buttonStyle={
        backgroundColor:'#0000ff',
        color:'white'


    };
  return (
    <>
    <div style={themeStyle }>
        <div className="center-btn">
        <button className="but" style={buttonStyle}onClick={increment}>increment button</button>
        </div>
        <h2 className='h2'>count:{count}</h2>
        <div className="center-btn">

        <button  style={buttonStyle} onClick={decrement}>decrement button</button>
        </div>

    </div>
      

   
    <Outlet />
    </>
  );
}

export default Counter;


   
  
