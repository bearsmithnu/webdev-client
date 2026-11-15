"use client";
import { useState } from "react";

export default function WorkingWithRemoteArrays() {
    const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
    const API = `${HTTP_SERVER}/lab5/todos`;

    const [todo, setTodo] = useState({
        id: "1",
        title: "New Task",
        completed: false,
        description: "alphabet"
    });

    return (
        <>

            <h4 className="py-2 text-lg font-bold">Arrays</h4>
            <a
                id="wd-retrieve-todos"
                className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
                href={API}>
                Get Todos</a>

            <h4 className="py-2">Retrieving an Item From an Array by ID</h4>
            <a id="wd-retrieve-todo-by-id"
                className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
                href={`${API}/${todo.id}`}>
                Get Todo by ID
            </a>
            <input id="wd-todo-id"
                value={todo.id}
                className="mx-2 border rounded border-gray-300"
                onChange={(e) => setTodo({ ...todo, id: e.target.value })} />

            <h4 className="py-2">Filtering Array Items</h4>
            <a id="wd-retrieve-completed-todos"
                className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
                href={`${API}?completed=true`}>
                Get Completed Todos
            </a>

            <h4 className="py-2">Creating New Items in an Array</h4>
            <a id="wd-create-todo"
                className="rounded bg-blue-600 px-3 p-1.5 text-sm text-white"
                href={`${API}/create`}>
                Create Todo
            </a>

            <h4 className="py-2">Removing From an Array</h4>
            <a id="wd-remove-todo"
                className="rounded bg-red-600 px-3 py-1.5 text-sm text-white"
                href={`${API}/${todo.id}/delete`}>
                Remove Todo with ID = {todo.id}
            </a>

            <h4 className="py-2">Updating an Item in an Array</h4>
            <a href={`${API}/${todo.id}/title/${todo.title}`}
                className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
                id="wd-update-todo-title">
                Update Todo
            </a>
            <input
                className="mx-2 border rounded border-gray-300"
                value={todo.id}
                onChange={(e) => setTodo({ ...todo, id: e.target.value })} />
            <input
                className="mx-2 border rounded border-gray-300"
                value={todo.title}
                onChange={(e) => setTodo({ ...todo, title: e.target.value })} />

                <div className="gap-2 my-4">
                <a id="wd-update-todo-completed"
                    className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
                    href={`${API}/${todo.id}/completed/${todo.completed ? "true" : "false"}`}>
                    Update Completed
                </a>
                <input id="wd-todo-completed"
                    type="checkbox"
                    value={`${todo.completed}`}
                    className="mx-2 border rounded border-gray-300"
                    onChange={() => setTodo({ ...todo, completed: !todo.completed })} />
            </div>

            <div className="gap-2 my-4">
                <a id="wd-update-todo-description"
                    className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
                    href={`${API}/${todo.id}/description/${todo.description}`}>
                    Update Description
                </a>
                <input id="wd-todo-description"
                    className="mx-2 border rounded border-gray-300"
                    value={todo.description}
                    onChange={(e) => setTodo({ ...todo, description: e.target.value })} />
            </div>


        </>

    );
};