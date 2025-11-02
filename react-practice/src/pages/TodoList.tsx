import { useTodoList } from "./useTodoList"
import './TodoList.css'

export const TodoList = () => {


    const { todos,
        inputTodo,
        setInputTodo,
        handleAddTodo,
        updateTodo } = useTodoList()
    return (
        <>
            <h1>Todos</h1>
            <input type="text" value={inputTodo} onChange={(e) => setInputTodo(e.target.value)} />
            <button onClick={() => handleAddTodo(inputTodo)}>AddTodo</button>
            {todos.map((todo) => (
                <div key={todo.id} className="Todo-container">
                    <p>{todo.id}. </p>
                    <p>{todo.title}</p>
                    <input type="checkbox" checked={todo.completed} onChange={() => updateTodo(todo.id)} />
                </div>
            ))}

        </>
    )
}