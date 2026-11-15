"use client";
import { useState, useEffect } from "react";
import * as client from "./client";

export default function WorkingWithRemoteObjectsAsync() {

    const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;

    const [assignment, setAssignment] = useState({
        id: 0,
        title: "",
        description: "",
        due: "",
        completed: false,
        score: 0,
    });
    const fetchAssignment = async () => {
        setAssignment(await client.fetchAssignment());
    };
    const updateTitle = async () => {
        setAssignment(await client.updateTitle(assignment.title));
    };

    useEffect(() => { fetchAssignment(); }, []);

    return (
        <>
            <h4 className="py-2 text-lg font-bold">Working With Objects Asynchronously</h4>
            <h4 className="py-2 text-md font-bold">Assignment</h4>

            <input type="text"
                className="my-2 border rounded border-gray-300 block"
                value={assignment.title}
                onChange={(e) => setAssignment({ ...assignment, title: e.target.value })} />

            <textarea
                rows={5}
                cols={30}
                className="my-2 border rounded border-gray-300 block"
                value={assignment.description}
                readOnly />

            <input type="date"
                className="my-2 border rounded border-gray-300 block"
                value={assignment.due}
                readOnly />

            <label className="block my-2">
                <input type="checkbox"
                    className="me-2"
                    value={assignment.completed + ""}
                    readOnly />
                Completed
            </label>

            <button type="button"
                className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
                onClick={updateTitle}>
                Update Title
            </button>
            <pre>{JSON.stringify(assignment, null, 2)}</pre>
        </>
    );
};