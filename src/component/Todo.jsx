import { useState } from "react"

function Todo(props) {
  let [num,setNum] = useState(0)
  // let num = 0  
  console.log(num)
  
  
  function add() {

    setNum(num+1)
  }
  function sub() {
    
    setNum(num-1)
  }
  function zero() {
    
    setNum(0)
  }

  return (
    <div>
      <h1>{num}</h1>
      <button onClick={() => sub()}>-1</button>
      <button onClick={() => add()}>+1</button>
      <button onClick={() => zero()}>歸零</button>
    </div>
  );
}
export default Todo;