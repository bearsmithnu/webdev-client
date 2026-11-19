import ModuleControlButtons from "./ModuleControlButtons";
import Lesson from "./Lesson";
import { type CourseModule, useModulesStore } from "../../client";
import * as client from "../../client";

export default function Module({ module }: { module: CourseModule }) {

  const updateModule = useModulesStore((state) => state.updateModule);
  const onUpdateModule = async (module: CourseModule) => {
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
          {module.editing ? (
            <input
              defaultValue={module.name}
              className="w-1/2 rounded border border-neutral-300 px-2 py-1 text-base"
              onChange={(e) =>
                onUpdateModule({ ...module, name: e.target.value })
              }
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  onUpdateModule({ ...module, editing: false });
                }
              }}
            />
          ) : (
            module.name
          )}
        </span>
        <span className="ms-2 flex items-center gap-2">
          <ModuleControlButtons
            onEditModule={() => updateModule({ ...module, editing: true })}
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