import { useEffect, useState, useMemo } from "react";
import { fetchDataFromUrl } from "../helpers/apiInstance";

type Todo = {
  completed: boolean;
  id: number;
  title: string;
  userId: number;
};

export const useTodoList = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [inputTodo, setInputTodo] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [charCount, setCharCount] = useState(0);
  const [inputDisabled, setInputDisabled] = useState(false);

  const itemsPerPage = 10;

  const totalPages = Math.ceil(todos.length / itemsPerPage);

  const handleAddTodo = (todoName: string) => {
    setTodos((prev) => [
      ...prev,
      {
        title: todoName,
        id: prev.length + 1,
        userId: 1,
        completed: false,
      },
    ]);
    setInputTodo("");
  };

  const updateTodo = (id: number) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleCharcount = (char: string, maxCount: number) => {
    const count = char.length;
    if (count < maxCount && inputDisabled === false) {
      setCharCount(char.length);
      setInputTodo(char);
      setInputDisabled(false);
    } else {
      setInputTodo(char);
      setInputDisabled(true);
    }
  };

  const paginatedTodos = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return todos.slice(startIndex, endIndex);
  }, [todos, currentPage, itemsPerPage]);

  const fetchTodos = async () => {
    const todos = await fetchDataFromUrl(
      "https://jsonplaceholder.typicode.com/todos"
    );
    setTodos(todos);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  return {
    todos,
    paginatedTodos,
    inputTodo,
    setInputTodo,
    handleAddTodo,
    updateTodo,
    currentPage,
    setCurrentPage,
    totalPages,
    handleCharcount,
    charCount,
    inputDisabled,
  };
};
