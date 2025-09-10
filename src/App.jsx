import { useState } from 'react';
import TodoItem from './componant/TodoItem';
import './App.css'

const mockdata = [
  { id: 0, content: "코딩 공부하기" },
  { id: 1, content: "프로젝트 제작하기" },
  { id: 2, content: "기능사 실기 공부하기" },
  { id: 3, content: "세탁하기" },
];

function App() {
  const parsedData = JSON.parse(localStorage.getItem("todos"));
  const [todos, setTodos] = useState(parsedData || []);
  const [content, setContent] = useState(""); /* 문자열을 비울 땐 ""기입  */

  localStorage.setItem("todos", JSON.stringify(todos));

  const onCreate = () => {
    if (content === "") {
      return;
    }//빈 입력을 방지 ,컨텐트 변수에 비어있다면,
    setTodos((todos) => [...todos, { id: Date.now(), content: content }]);
    setContent("") //추가 후 입력창 비우기
    /* [기존값,새값] ,Date.now() 현재시간 */
    //Date.now() 1970년 1월1일 0시0분 기준으로 
    //현재까지 시간을 ms로 바꾼 숫자 밀리세컨즈
  }

  const onEnter = (e) => {
    if (e.key === "Enter") { //Enter키 입력 시 실행
      onCreate();
    }
  }

  const onDel = (targetID) => {
    setTodos((todos) => todos.filter((item) => item.id !== targetID))
  }

  return (
    <>
      <div id="wrap">
        <div className="inner">
          <h1>My Todo List</h1>
          <div className="add">
            <input onKeyDown={onEnter} value={content} onChange={(e) => { setContent(e.target.value) }} type="text" placeholder='할 일을 입력하세요!' /> {/* (event)를 (e)로작성해도된다. 이벤트값을 읽다 */}
            <button onClick={onCreate}>추가</button>
          </div> {/* add */}
          <div className="list">
            {todos.map(({ id, content }) => {
              return <TodoItem onDel={onDel} key={id} id={id} content={content}></TodoItem>
            })}
          </div>{/* list */}
        </div>
      </div>
    </>
  )
}

export default App
