"use client";
import { FaPlus, FaSearch } from "react-icons/fa";
import AssignmentItem from "./AssignmentItem";
import { useParams, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import * as client from "../../client";
import AssignmentEditor from "./AssignmentEditor";


export default function AssignmentsPage() {
  const { cid } = useParams();
  const [assignments, setAssignments] = useState<client.Assignment[]>([]);
  const [addingNew, setAddingNew] = useState(false);

  const refresh = async () => {
    const assns = await client.findAssignmentsForCourse(cid + "");
    setAssignments(assns);
  }

  useEffect(() => { refresh(); }, [])

  return (
    <>
      <div className={addingNew ? "block" : "hidden"}>
        <AssignmentEditor
          onClose={() => {setAddingNew(false); refresh();}}
        />
      </div>
      <div id="wd-assignments" className={addingNew ? "hidden" : "block"}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="relative">
            <FaSearch className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-neutral-500" />
            <input
              placeholder="Search for Assignments"
              id="wd-search-assignment"
              className="rounded border py-1.5 pr-3 pl-9 text-sm"
            />
          </div>
          <div className="flex gap-2">
            <button
              id="wd-add-assignment-group"
              type="button"
              className="inline-flex items-center gap-1 rounded border px-3 py-1.5 text-sm"
            >
              <FaPlus /> Group
            </button>
            <button
              id="wd-add-assignment"
              type="button"
              className="inline-flex items-center gap-1 border rounded bg-red-600 hover:bg-red-700 px-3 py-1.5 text-sm font-medium text-white"
              onClick={() => setAddingNew(true)}
            >
              <FaPlus /> Assignment
            </button>
          </div>
        </div>
        <h3
          id="wd-assignments-title"
          className="mb-3 flex items-center justify-between rounded bg-neutral-200 p-3 text-lg"
        >
          <span>ASSIGNMENTS 40% of Total</span>
          <button
            type="button"
            className="inline-flex items-center rounded border bg-white px-2 py-0.5 text-sm"
          >
            <FaPlus />
          </button>
        </h3>
        <ul id="wd-assignment-list" className="m-0 list-none p-0">
          {assignments.map((assignment) => (
            <AssignmentItem
              key={assignment._id}
              assignment={assignment}
              refresh={refresh}
            />
          ))}
        </ul>
      </div>
    </>
  );
}
