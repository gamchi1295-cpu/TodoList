
import { useState } from 'react';
import './App.css'
import TodoItem from './component/TodoItem'




function App() {
  
  const parsedData = JSON.parse(localStorage.getItem("todos"))

  const [todos, setTodos] = useState(parsedData || []);
  const [content, setContent]=useState("");

  localStorage.setItem("todos" , JSON.stringify(todos));
  const onContent = (e) =>{
    setContent(e.target.value);
  }

  

  const onAdd = () => {
    if(content === ""){
      return;
    }
    setTodos((prevTodos)=>{return[...prevTodos,{id : Date.now() , content : content}]})
    setContent("");
  }

  

  const onEnter = (e) =>{
    if(e.key === "Enter"){
      onAdd();
    }
  }

  

  const onDelete = (targetId) =>{
    setTodos((prevTodos)=>{return prevTodos.filter((item)=>{
      return item.id !== targetId
    })});
  }

  return (
    <>
      <div id="wrap">
        <div className="inner">
          <h1>My Todo List</h1>

            

          <div className="add">
            <input onChange={onContent} onKeyDown={onEnter} value={content} type="text" placeholder='할 일을 입력하세요!'/>
            <button type="button" onClick={onAdd}>추가</button>
          </div>

          <div className="list">
            {todos.map(({id, content})=>{
              return <TodoItem id={id} content={content} onDelete={onDelete}></TodoItem>
              })}
            
          </div>
        </div>
      </div>
    </>
  )
}

export default App
