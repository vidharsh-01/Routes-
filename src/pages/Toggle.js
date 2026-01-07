import React, { useState } from 'react'

function Toggle() {
    const[isDark,setisDark]=useState(false);
    const themeStyle={
        backgroundColor:isDark ?'#333':'#fff',
        color:isDark?'#fff':'#333',
        minHeight:'100vh',
        padding:'20px'


    }
  return (
    <div style={themeStyle}>
    <h1 >{isDark?'DARKMODE':'LIGHTMODE'}</h1>
    <button onClick={()=>setisDark(!isDark)}>Switch {isDark?'Light':'Dark '}Theme</button>
    </div>
  )
}

export default Toggle