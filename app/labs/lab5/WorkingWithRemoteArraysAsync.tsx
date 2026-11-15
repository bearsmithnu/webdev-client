"use client";
import { useState, useEffect } from "react";
import * as client from "./client";
import { FaTrash, FaPlusCircle, FaPencilAlt } from "react-icons/fa";
import { TiDelete } from "react-icons/ti";

type Todo = {
        id: number;
        title: string;
        completed: boolean;
        editing: boolean;
    };

export default function WorkingWithRemoteArraysAsync() {
    const [todos, setTodos] = useState<Todo[]>([]);

    const fetchTodos = async () => {
        setTodos(await client.fetchTodos());
    };

    const removeTodo = async (todo: Todo) => {
        setTodos(await client.removeTodo(todo));
    };

    const createNewTodo = async () => {
        setTodos(await client.createNewTodo());
    };

    const postNewTodo = async () => {
        const newTodo = await client.postNewTodo({
            title: "New Posted Todo",
            completed: false,
        });
        setTodos([...todos, newTodo]);
    };

    const editTodo = (todo: Todo) => {
        setTodos(todos.map((t) => (t.id === todo.id ? { ...todo, editing: true } : t)));
    };
    const updateTodo = async (todo: Todo) => {
        await client.updateTodo(todo);
        setTodos(todos.map((t) => (t.id === todo.id ? todo : t)));
    };

    const [errorMessage, setErrorMessage] = useState(null);
    const deleteTodo = async (todo: Todo) => {
        try {
            await client.deleteTodo(todo);
            setTodos(todos.filter((t) => t.id !== todo.id));
        } catch (error: any) {
            setErrorMessage(error.response.data.message);
        }
    };

    const [editingTitle, setEditingTitle] = useState("");


    useEffect(() => { fetchTodos(); }, []);
    return (
        <>
            {errorMessage && (
                <p id="wd-todo-error-message" className="rounded bg-red-100 px-3 py-2 text-red-800">
                    {errorMessage}
                </p>
            )}
            <h4 className="py-2 text-lg font-bold">Working With Arrays Asynchronously</h4>

            <ul>
                {todos.map((todo) => (
                    <li key={todo.id}>
                        <input type="checkbox" checked={todo.completed}
                            onChange={(e) => updateTodo({ ...todo, completed: e.target.checked })} />
                        <span className={todo.completed ? "line-through" : ""}>{todo.title}</span>

                        <FaTrash
                            onClick={() => removeTodo(todo)}
                            id="wd-remove-todo"
                            className="cursor-pointer text-red-600 inline" />

                        <TiDelete
                            onClick={() => deleteTodo(todo)}
                            id="wd-delete-todo"
                            className="cursor-pointer text-2xl text-red-600 inline" />

                        <FaPencilAlt
                            onClick={() => {
                                setEditingTitle(todo.title);
                                editTodo(todo);
                            }}
                            className="cursor-pointer text-blue-600 inline" />
                        {todo.editing &&
                            <form
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    updateTodo({ ...todo, title: editingTitle, editing: false });
                                }}>
                                <input type="text"
                                    className="border rounded border-gray-300"
                                    value={editingTitle}
                                    onChange={(e) => setEditingTitle(e.target.value)}

                                />
                            </form>}


                    </li>
                ))}
            </ul>

            <label className="block">
                <FaPlusCircle
                    onClick={createNewTodo}
                    id="wd-create-todo"
                    className="cursor-pointer text-green-600 inline" />
                Create New Todo
            </label>
            <label className="block">
                <FaPlusCircle
                    onClick={postNewTodo}
                    id="wd-post-todo"
                    className="cursor-pointer text-blue-600 inline" />
                Post New Todo
            </label>
        </>
    );
}