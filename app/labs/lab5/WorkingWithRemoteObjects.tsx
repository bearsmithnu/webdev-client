"use client";
import { useState } from "react";

export default function WorkingWithRemoteObjects() {
    const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
    const [assignment, setAssignment] = useState({
        id: 1, title: "NodeJS Assignment",
        description: "Create a NodeJS server with ExpressJS",
        due: "2021-10-10",
        completed: false,
        score: 0,
    });
    const [module, setModule] = useState({
        id: 0,
        name: "Annotated bibliography",
        description: "Learn to annotate some sources in MLA, APA, and Chicago styles",
        course: "ENGW3315",
    });

    const ASSIGNMENT_API_URL = `${HTTP_SERVER}/lab5/assignment`;
    const MODULE_API_URL = `${HTTP_SERVER}/lab5/module`;

    return (
        <>
            <h4 className="py-2 text-lg font-bold">Objects</h4>
            <h4 className="py-2">Retrieving Objects</h4>
            <a id="wd-retrieve-assignments"
                className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
                href={`${HTTP_SERVER}/lab5/assignment`}>
                Get Assignment
            </a>

            <h4 className="py-2">Retrieving Properties</h4>
            <a id="wd-retrieve-assignment-title"
                className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
                href={`${HTTP_SERVER}/lab5/assignment/title`}>
                Get Title
            </a>

            <h4 className="py-2">Modifying Properties</h4>
            <div className="gap-2 mb-4">
                <a id="wd-update-assignment-title"
                    className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white grow-0"
                    href={`${ASSIGNMENT_API_URL}/title/${assignment.title}`}>
                    Update Title
                </a>
                <input id="wd-assignment-title"
                    className="mx-2 border rounded border-gray-300 grow-0"
                    value={assignment.title}
                    onChange={(e) => setAssignment({ ...assignment, title: e.target.value })} />
            </div>
            <div className="gap-2 my-4">
                <a id="wd-update-assignment-score"
                    className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
                    href={`${ASSIGNMENT_API_URL}/score/${assignment.score}`}>
                    Update Score
                </a>
                <input id="wd-assignment-score"
                    type="number"
                    className="mx-2 border rounded border-gray-300"
                    value={assignment.score}
                    onChange={(e) => setAssignment({ ...assignment, score: e.target.valueAsNumber })} />
            </div>
            <div className="gap-2 my-4">
                <a id="wd-update-assignment-completed"
                    className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
                    href={`${ASSIGNMENT_API_URL}/${assignment.completed ? "completed" : "incomplete"}`}>
                    Update Completed
                </a>
                <input id="wd-assignment-completed"
                    type="checkbox"
                    className="mx-2 border rounded border-gray-300"
                    onChange={() => setAssignment({ ...assignment, completed: !assignment.completed })} />
            </div>

            <h4 className="py-2">Module</h4>
            <div className="gap-2 mb-4">
                <a id="wd-retrieve-module"
                    className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white me-2"
                    href={MODULE_API_URL}>
                    Get Module
                </a>
                <a id="wd-retrieve-module-name"
                    className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
                    href={`${MODULE_API_URL}/name`}>
                    Get Module Name
                </a>
            </div>
            <div className="gap-2 mb-4">
                <a id="wd-update-module-name"
                    className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white grow-0"
                    href={`${MODULE_API_URL}/name/${module.name}`}>
                    Update Name
                </a>
                <input id="wd-module-name"
                    className="mx-2 border rounded border-gray-300"
                    value={module.name}
                    onChange={(e) => setModule({ ...module, name: e.target.value })} />
            </div>
            <div className="gap-2 my-4">
                <a id="wd-update-module-description"
                    className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
                    href={`${MODULE_API_URL}/description/${module.description}`}>
                    Update Description
                </a>
                <input id="wd-module-description"
                    className="mx-2 border rounded border-gray-300"
                    value={module.description}
                    onChange={(e) => setModule({ ...module, description: e.target.value })} />
            </div>
        </>

    );
}