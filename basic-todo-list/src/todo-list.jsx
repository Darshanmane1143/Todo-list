import {use, useState} from 'react';
import { v4 as uuidv4 } from 'uuid';

export default function Todo() {
    let [todos, setTodos] = useState([{task: "Sample Task",id: uuidv4() }]);
    let [newTodo, setNewTodo] = useState("");

    let addNewTask = () => {
       setTodos([...prevtodos, {task: newTodo, id: uuidv4()}]);
       setNewTodo("");
    }

    let updateTodoValue = (event) => {

        setNewTodo(event.target.value);
    }

    let deleteTodo = (id) => {
        console.log(id);
    }

    return (
        <div>

        <input placeholder="Add a new task" value={newTodo} onChange={updateTodoValue}></input>
        <button onClick={addNewTask}>Add</button>
        <br></br>
        <br></br>
        <hr></hr>
        <h4> Basic to-do list</h4>
        <ul>
            {
                todos.map((todo) => {
                    return<li key={todo.id}>
                        <span>{todo.task}</span>
                        <button onClick={() => deleteTodo(todo.id)}>delete</button>
                        </li>;
                }
                )
            }
        </ul>
        </div>
    );
}
