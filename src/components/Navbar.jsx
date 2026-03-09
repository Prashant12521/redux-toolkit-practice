import { useSelector, useDispatch } from 'react-redux'
import {multiplyByTwo} from '../redux/counter/counterSlice.js';

const Navbar = () => {

  const count = useSelector((state) => state.counter.value)
  const dispatch = useDispatch()

  return (
    <div>
      <p>I am a navbar with counter {count}</p> 
      <button onClick={()=>{dispatch(multiplyByTwo())}}>Multiply</button>
    </div>
  )
}

export default Navbar