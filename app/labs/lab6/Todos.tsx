"use client";
import "./index.css";
import { useState, useEffect } from "react";
import * as client from "./client";
import { FaTrash } from "react-icons/fa";

type Todo = { _id: number, title: string, completed: boolean };

export default function Todos() {

    const [newTodo, setNewTodo] = useState("");

    const [todos, setTodos] = useState<Todo[]>([]);

    const getAllTodos = async () => {
        const allDos = await client.getAllTodos();
        setTodos(allDos);
    };

    const getCompletedTodos = async () => {
        const compDos = await client.getCompleteTodos();
        setTodos(compDos);
    }

    const [onlyCompletedTodos, setOnlyCompletedTodos] = useState(false);

    const refresh = () => {
        if (onlyCompletedTodos) {
            getCompletedTodos();
        }
        else {
            getAllTodos();
        }
    };

    const submitNewTodo = async () => {
        await client.createTodo(newTodo);
        refresh();
        setNewTodo("");
    }

    const updateTodo = async (todo: Todo)  => {
        await client.updateTodo(todo);
        refresh();
    };

    const deleteTodo = async (todo: Todo) => {
        await client.deleteTodo(todo._id);
        refresh();
    }


    useEffect(refresh, [onlyCompletedTodos]);

    return (
        <>
            <h4 className="text-lg font-bold">Lab 6 Todos (Mongoose CRUD)</h4>

            <button
                type="button"
                className="p-2 text-white rounded-sm bg-blue-600 me-2"
                onClick={() => setOnlyCompletedTodos(false)}
            >
                Find all
            </button>
            <button
                type="button"
                className="p-2 text-white rounded-sm bg-blue-600 me-2"
                onClick={() => setOnlyCompletedTodos(true)}
            >
                Find completed
            </button>
            <button
                type="button"
                className="p-2 text-white rounded-sm bg-green-600 me-2"
                onClick={submitNewTodo}
            >
                Create
            </button>
            <input
                type="text"
                placeholder="New todo..."
                className="block my-2 border rounded border-gray-300"
                value={newTodo}
                onChange={(e) => setNewTodo(e.target.value)}
            />

            <ul>
                {todos.map((todo) =>
                    <li key={todo._id}>
                        <input type="checkbox" checked={todo.completed} onChange={() => updateTodo({ ...todo, completed: !todo.completed })} />
                        {"  " + todo.title + " "}
                        <FaTrash
                            onClick={() => deleteTodo(todo)}
                            className="cursor-pointer text-red-600 inline" />
                    </li>)}
            </ul>
        </>
    );
};