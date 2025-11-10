import React, { useState } from 'react';

function App() 
{
  const [todo, setToDo] = useState('');
  const [todolist, setToDoList] = useState([]);

  const addToDo = () => 
  {
    if(todo.trim() === '')
    return;
    setToDoList([...todolist,{id:Date.now(),text:todo,completed:false}])
    setToDo('');
  }

  return (
    <div>
      <h2>TO DO LIST</h2>
      <div>
        <input type="text" placeholder="Add New Task" value={todo} onChange={(e) => setToDo(e.target.value)}/>
        <button onClick={addToDo}>+</button>
      </div>
      <ul>
        {todolist.map((item) =>
        <li key={item.id}>{item.text}</li>)}
      </ul>
    </div>
  );
}

export default App;