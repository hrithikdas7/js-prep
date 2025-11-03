import { useTodoList } from "./useTodoList";
import "./TodoList.css";
import { Pagination } from "../utils/Pagination";

export const TodoList = () => {
  const {
    paginatedTodos,
    inputTodo,
    handleAddTodo,
    updateTodo,
    currentPage,
    totalPages,
    setCurrentPage,
    charCount,
    handleCharcount,
    inputDisabled,
  } = useTodoList();
  return (
    <>
      <h1>Todos</h1>
      <input
        type="text"
        value={inputTodo}
        onChange={(e) => handleCharcount(e.target.value, 10)}
        maxLength={10}
      />
      <p>{inputDisabled ? "Exceeds char limit" : charCount}</p>
      <button onClick={() => handleAddTodo(inputTodo)} disabled={inputDisabled}>
        AddTodo
      </button>
      {paginatedTodos.map((todo) => (
        <div key={todo.id} className="Todo-container">
          <p>{todo.id}. </p>
          <p>{todo.title}</p>
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => updateTodo(todo.id)}
          />
        </div>
      ))}
      <Pagination
        currentPage={currentPage}
        TotalPages={totalPages}
        onhandlePageChange={(e) => setCurrentPage(e)}
      />
    </>
  );
};
