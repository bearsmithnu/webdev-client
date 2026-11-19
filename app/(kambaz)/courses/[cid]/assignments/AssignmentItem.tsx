import Link from "next/link";
import { FaFileAlt, FaTrash } from "react-icons/fa";
import { useState } from "react";
import ConfirmDeleteAssignment from "../ConfirmDelete";
import * as client from "../../client";
import { useParams } from "next/navigation";

export default function AssignmentItem({
  assignment,
  refresh,
}: {
  assignment: client.Assignment;
  refresh: () => void;
}) {
  const { cid } = useParams();

  const onDelete = async (id: string) => {
    await client.deleteAssignment(id);
    refresh();
  };

  const [showDeleteConfirm, setDeleteConfirm] = useState(false);

  return (
    <>
      {showDeleteConfirm &&
        <ConfirmDeleteAssignment
          close={() => setDeleteConfirm(false)}
          onDelete={() => onDelete(assignment._id)}
          title={assignment.title}
        />}
      <li className="wd-assignment-list-item mb-3 flex gap-3 border border-neutral-300 border-l-[3px] border-l-green-600 bg-white p-3 relative">
        <FaFileAlt className="mt-3 shrink-0 text-xl text-green-700" />
        <Link
          href={`/courses/${cid}/assignments/${assignment._id}`}
          className="wd-assignment-link font-semibold text-neutral-900 no-underline grow"
        >
          {assignment.title}
          <div className="mt-1 text-sm font-normal text-neutral-600">
            {`Multiple Modules | Not available until ${assignment.available} | Due ${assignment.due} | ${assignment.points} pts`}
          </div>
        </Link>
        <FaTrash
          className="cursor-pointer text-red-600 self-end mb-4"
          onClick={() => setDeleteConfirm(true)}
          title="Delete assignment"
        />
      </li>
    </>
  );
}
