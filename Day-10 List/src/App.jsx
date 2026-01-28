import React from 'react'
import {useRef, useState} from  'react'
import './App.css'

const App = () => {

  const[list,setList]=useState([]);
  const inputRef= useRef();

  const handlesubmit = (e) =>{
    e.preventDefault();
    let newList = [...list];
    newList.push(inputRef.current.value);
    setList(newList);
    inputRef.current.value = ' ';
  }

  console.log(list);

  return (
    <div className='container'>
      <div className="row justify-content-center">
        <div className="col-6">
          <form action="" method="post" onSubmit={handlesubmit}>
            <div className="mb-3">
              <h2>To Do</h2>
              <label htmlFor="">To Do</label>
              <input type="text" ref={inputRef} />
              <button type="btn">Add List</button>
            </div>
          </form>
        </div>
      </div>

      <div className="row justify-content-center">
        <div className="col-6">
         <ul>
          {
            list.map((val,i)=>{
              return(
                <li className='text-black' key={i}>{i+1}. {val}</li>
              )
            })
          }
         </ul>
        </div>
      </div>
    </div>
  )
}

export default App