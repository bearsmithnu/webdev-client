"use client";
import { usePazzaContext } from "./PazzaContext";

export default function FolderFilters() {

    const {folders, selectedFolder, setSelectedFolder} = usePazzaContext();

    const folderSelector = async (folderId: string) => {
        if (folderId === selectedFolder) {
            setSelectedFolder(null);
        }
        else {
            setSelectedFolder(folderId);
        }
    }

    return (
        <div className="relative top-0 h-15 bg-gray-200 border border-gray-300 flex flex-row justify-start gap-3 px-3 items-stretch">
            {folders?.map((fold) =>
                <div key={fold._id}
                    className={`self-center p-1 cursor-pointer ${selectedFolder === fold._id ?
                        "bg-gray-700 border rounded border-gray-700 text-white" : "bg-none text-gray-800"}`}
                    onClick={() => {
                        folderSelector(fold._id);
                    }}>

                    {fold.title} {" "}

                    {fold.unread > 0 &&
                        <span
                            id={fold._id}
                            className={`border px-2 rounded ${selectedFolder === fold._id ?
                                "bg-white border-white text-gray-800" :
                                "bg-cyan-700 border-cyan-700 text-white"}`}>
                            {fold.unread}
                        </span>}

                </div>)}

        </div>
    )

}