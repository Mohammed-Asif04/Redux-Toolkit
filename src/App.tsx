import { useAppSelector , useAppDispatch } from './redux/hooks'
import { increment , decrement } from './redux/slices/counter/counter'
import  {MyComp}  from './myComp';

function App() {

  const count = useAppSelector((state) => state.counter);
  const dispatch = useAppDispatch();

  return (
    <>
      <h1>Counter is {count} </h1>
      <button onClick={()=>dispatch(increment())}>Increment</button>
      <button onClick={()=>dispatch(decrement())}>Decrement</button>

      <MyComp/>
    </>
  )
}

export default App
