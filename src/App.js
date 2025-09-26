// import logo from './logo.svg';
import './App.css';
import { useState } from 'react';
import Toast from './Toast';
function App() {

  const [showToast,setShowToast]= useState(false);

  const handleClick=()=>{
    setShowToast(true)
    setTimeout(()=>setShowToast(false),3000)
  }
  return (
    <>
    
    <div>
      <button onClick={handleClick}>
        show Toast
      </button>
      <Toast message="Success" show={showToast}/>
    </div>
    </>
  );
}

export default App;
