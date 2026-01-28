import React from 'react'
import { useRef, useState } from 'react'
import './App.css'

const App = () => {

  const [hide, setHide] = useState(false);
  const textRef = useRef();
  const textRef1 = useRef();
  const inputRef = useRef();
  const nameRef = useRef();

  const handleHide = () => {
    textRef.current.style.opacity = "0";
  }

  const handleShow = () => {
    textRef.current.style.opacity = "1";
  }

  const handleToggle=() =>{
    setHide(!hide);
  }

  const handleChange=() =>{
    nameRef.current.innerText=inputRef.current.value;
  }

  const handleFocus=() =>{
    inputRef.current.style=" brown";
  }

  const handleOver=(e)=>{
    e.target.style.width="400px";
    e.target.style.borderRadius="15px";
  }
  const handleLeave=(e)=>{
    e.target.style.width="200px";
    e.target.style.borderRadius="0px";
  }

  return (
    <>
      <div>
        <button onClick={handleHide}>Hide</button> {' '}
        <button onClick={handleShow}>Show</button>
        <p ref={textRef} style={{ background: "brown", transition: "all 0.3s linear" }}>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Consectetur ullam, cumque voluptatem sunt dignissimos repellendus aliquid laboriosam soluta deserunt. Animi, nemo doloribus sed enim eaque excepturi tenetur eum dolores labore.
        Ex iste sint officiis et odit placeat cum debitis qui, ab dolores veniam, non quaerat, quidem ea? Dolorum quod dolorem ducimus iste? Architecto deleniti ipsum dolorem vel illum, repellendus veritatis?</p>
      </div>


      <div>
        <button onClick={handleToggle}>Toggle</button>
        <p ref={textRef1} style={{background: "brown", transition:"all 0.3s linear", opacity: `${hide ? "0" : "1"}`}}>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Maxime maiores odit accusantium libero temporibus dolore eligendi ea tenetur omnis sunt? Aperiam aliquam architecto exercitationem repudiandae sunt asperiores ad odio facilis!</p>
      </div>


      <div>
        <p>Enter Your Name</p>
        <input type="text" style={inputStyle} ref={inputRef} onChange={handleChange} onFocus={handleFocus} />

        <h2>Your Name: <span ref={nameRef}></span></h2>
      </div>

      
      <div style={box} onMouseOver={handleOver} onMouseLeave={handleLeave}>
          Lorem ipsum dolor sit...
      </div>
    </>

    
  )
}

export default App


const inputStyle={
  padding:"10px",
  borderRadius:"15px"
}

const box={
  width:"200px",
  height:"200px",
  background:"teal",
  fontSize:"2rem",
  transition:"all 0.5s linear",
  margin:"0 auto"
}