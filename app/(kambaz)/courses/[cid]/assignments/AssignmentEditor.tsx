import Link from "next/link";
import { useState } from "react";
import * as client from "../../client";
import { useParams } from "next/navigation";

export default function AssignmentEditor({
  startingAssn,
  onClose
}: {
  startingAssn?: client.Assignment;
  onClose: () => void;
}) {
  const { cid } = useParams();

  const [workingAssn, setWorkingAssn] = useState(startingAssn ?? client.emptyAssignment);

  const submit = async () => {
    if (startingAssn) {
      await client.updateAssignment(workingAssn);
    }
    else {
      await client.createAssignmentForCourse(cid + "", workingAssn);
    }
  };

  return (
    <>
      <div id="wd-assignments-editor" className="grid grid-cols-1 gap-4 p-5">
        <div className="grid grid-cols-1 gap-2">
          <label htmlFor="wd-name">Assignment Name</label>
          <input
            id="wd-name"
            value={workingAssn.title}
            className="rounded border border-gray-300 text-md font-light py-3 px-2 inset-shadow-xs"
            onChange={(e) => setWorkingAssn({ ...workingAssn, title: e.target.value })}
          />
          <span>Assignment id: {startingAssn?._id}</span>
        </div>
        <textarea
          id="wd-description"
          value={workingAssn.description}
          className="text-md font-light py-3 px-2 rounded border border-gray-300 inset-shadow-xs h-30"
          onChange={(e) => setWorkingAssn({ ...workingAssn, description: e.target.value })}
        />
        <div className="grid grid-cols-2 gap-4 justify-end">
          <label htmlFor="wd-points" className="flex justify-end">
            Points
          </label>
          <input
            type="number"
            id="wd-points"
            className="text-md font-light py-3 px-2 rounded border border-gray-300"
            value={workingAssn.points}
            onChange={(e) => setWorkingAssn({ ...workingAssn, points: e.target.valueAsNumber })}
          />
          <label htmlFor="wd-group" className="flex justify-end">
            Assignment Group
          </label>
          <div>
            <select
              id="wd-group"
              defaultValue="ASSIGNMENTS"
              className="text-md font-light py-3 px-2 rounded border border-gray-300"
            >
              <option value="ASSIGNMENTS">Assignments</option>
              <option value="QUIZZES">Quizzes</option>
              <option value="EXAMS">Exams</option>
              <option value="PROJECT">Project</option>
            </select>
          </div>

          <div>
            <label htmlFor="wd-display-grade-as" className="flex justify-end">
              Display Grade
            </label>
          </div>

          <div>
            <select
              id="wd-display-grade-as"
              defaultValue="PERCENTAGE"
              className="text-md font-light py-3 px-2 rounded border border-gray-300"
            >
              <option value="PERCENTAGE">Percentage</option>
            </select>
          </div>

          <div>
            <label htmlFor="wd-submission-type" className="flex justify-end">
              Submission Type
            </label>
          </div>
          <div
            id="wd-submission-type"
            className="rounded border border-gray-300 p-3 grid grid-cols-1 gap-3"
          >
            <select
              defaultValue="ONLINE"
              className="text-md font-light py-3 px-2 rounded border border-gray-300"
            >
              <option value="ONLINE">Online</option>
            </select>

            <span className="font-bold">Online Entry Options</span>

            <div>
              <input
                type="checkbox"
                name="online-submission-type"
                id="wd-text-entry"
              />
              <label htmlFor="wd-text-entry">Text Entry</label>
            </div>

            <div>
              <input
                type="checkbox"
                name="online-submission-type"
                id="wd-website-url"
              />
              <label htmlFor="wd-website-url">Website URL</label>
            </div>

            <div>
              <input
                type="checkbox"
                name="online-submission-type"
                id="wd-media-recordings"
              />
              <label htmlFor="wd-media-recordings">Media Recordings</label>
            </div>

            <div>
              <input
                type="checkbox"
                name="online-submission-type"
                id="wd-student-annotation"
              />
              <label htmlFor="wd-student-annotation">Student Annotation</label>
            </div>

            <div>
              <input
                type="checkbox"
                name="online-submission-type"
                id="wd-file-upload"
              />
              <label htmlFor="wd-file-upload">File Uploads</label>
            </div>
          </div>

          <div className="flex justify-end">
            <label htmlFor="wd-assign">Assign</label>
          </div>
          <div id="wd-assign" className="rounded border border-gray-300 p-3">
            <label htmlFor="wd-assign-to" className="font-bold">
              Assign To
            </label>
            <br />
            <input
              type="text"
              id="wd-assign-to"
              className="text-md font-light py-3 px-2 rounded border border-gray-300"
            />
            <br />

            <label htmlFor="wd-due-date" className="font-bold">
              Due
            </label>
            <br />
            <input
              type="date"
              id="wd-due-date"
              value={workingAssn.due}
              className="text-md font-light py-3 px-2 rounded border border-gray-300"
              onChange={(e) => setWorkingAssn({ ...workingAssn, due: e.target.value })}
            />
            <br />

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="wd-available-from" className="font-bold">
                  Available from
                </label>
                <br />
                <input
                  type="date"
                  id="wd-available-from"
                  value={workingAssn.available}
                  className="text-md font-light py-3 px-2 rounded border border-gray-300"
                  onChange={(e) => setWorkingAssn({ ...workingAssn, available: e.target.value })}
                />
              </div>

              <div>
                <label htmlFor="wd-available-until" className="font-bold">
                  Until
                </label>
                <br />
                <input
                  type="date"
                  id="wd-available-until"
                  className="text-md font-light py-3 px-2 rounded border border-gray-300"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2">
        <label htmlFor="wd-ai-editor-notes">Sample notes</label>
        <textarea
          id="wd-ai-editor-notes"
          placeholder="Take some notes here."
          className="text-md font-light py-3 px-2 rounded border border-gray-300 inset-shadow-xs h-30"
        />
      </div>

      <hr />
      <div className="flex justify-end gap-2">
          <button
            type="button"
            id="wd-cancel"
            className="rounded border border-gray-300 px-3 py-1.5 text-sm"
            onClick={onClose}
          >
            Cancel
          </button>{" "}
          <button
            type="button"
            id="wd-save"
            className="rounded border border-gray-300 bg-red-600 px-3 py-1.5 text-sm font-medium text-white"
            onClick={() => {
              submit();
              onClose();
            }}
          >
            Save
          </button>
      </div>
    </>
  );
}
