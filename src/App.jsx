import { useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import { useSelector, useDispatch } from 'react-redux'
import {increment, decrement, incrementByAmount} from './redux/counter/counterSlice.js';
import Footer from "./components/Footer.jsx";

function App() {
  const count = useSelector((state) => state.counter.value)
  const dispatch = useDispatch()
  return (
    <>
      <Navbar />
      <div>
        {count}
        <button onClick={()=>{dispatch(increment())}}>+</button>
        <button onClick={()=>{dispatch(decrement())}}>-</button>
        <button onClick={()=>{dispatch(incrementByAmount(5))}}>+5</button>
      </div>
      <Footer/>
    </>
  );
}

export default App;
