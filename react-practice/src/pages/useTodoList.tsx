import { useEffect, useState } from "react"
import { fetchDataFromUrl } from "../helpers/apiInstance"



type Todos = {

    completed: boolean
    id: number
    title: string
    userId: number
}[]

export const useTodoList = () => {

    const [todos, setTodos] = useState<Todos>([])
    const [inputTodo, setInputTodo] = useState("")

    const handleAddTodo = (todoName: string) => {
        setTodos((prev) => [...prev, { title: todoName, id: prev.length + 1, userId: 1, completed: false }])
        setInputTodo("")
    }

    const updateTodo = (id: number) => {
        setTodos((prev) => prev.map((todo) => (
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        )))
    }


    const filteredNotcompletedTodos = todos.filter((todos) => !todos.completed)




    const fetchTodos = async () => {
        const todos = await fetchDataFromUrl("https://jsonplaceholder.typicode.com/todos")
        setTodos(todos)
    }

    useEffect(() => {
        fetchTodos()
    }, [])
    return {
        todos,
        inputTodo,
        setInputTodo,
        handleAddTodo,
        updateTodo
    }
}