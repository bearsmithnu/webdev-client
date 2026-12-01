import ModuleControlButtons from "./ModuleControlButtons";
import Lesson from "./Lesson";
import { type CourseModule, useModulesStore } from "../../client";
import * as client from "../../client";
import { useState } from "react";

export default function Module({ module }: { module: CourseModule }) {

  const [editing, setEditing] = useState(false);

  const updateModule = useModulesStore((state) => state.updateModule);

  const onUpdateModule = async () => {
    updateModule(await client.updateModule(module));
  }

  const deleteModule = useModulesStore((state) => state.deleteModule);
  const onDeleteModule = async () => {
    await client.deleteModule(module._id);
    deleteModule(module._id);
  };


  return (
    <li className="wd-module mb-5 overflow-hidden border border-neutral-400 p-0 text-xl">
      <div className="wd-title flex items-center justify-between bg-neutral-200 p-3 ps-2">
        <span className="min-w-0 flex-1">
          {editing ? (
            <input
              defaultValue={module.name}
              className="w-1/2 rounded border border-neutral-300 px-2 py-1 text-base"
              onChange={(e) =>
                updateModule({ ...module, name: e.target.value })
              }
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  onUpdateModule();
                  setEditing(false);
                }
              }}
            />
          ) : (
            module.name
          )}
        </span>
        <span className="ms-2 flex items-center gap-2">
          <ModuleControlButtons
            onEditModule={() => setEditing(true)}
            onDeleteModule={onDeleteModule} />
        </span>
      </div>

      <ul className="wd-lessons m-0 list-none p-0">
        {module.lessons?.map((lesson) => (
          <Lesson key={lesson._id} title={lesson.name} />
        ))}
      </ul>
    </li>
  );
}