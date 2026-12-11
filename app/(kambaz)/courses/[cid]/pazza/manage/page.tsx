"use client";
import * as client from "../client";
import { usePazzaContext } from "../PazzaContext";
import { useEffect, useState } from "react";
import { useAccountContext } from "../../../../account/AccountContext";
import { FaPencil, FaTrash } from "react-icons/fa6";
import { useParams } from "next/navigation";

export default function ManageClass() {
    const { cid } = useParams();
    const { currentUser } = useAccountContext();
    const { instructorView, setInstructorView, folders, setFolders } = usePazzaContext();

    const headerTabs = [
        { _id: 1, title: "General Settings" },
        { _id: 2, title: "Customize Q & A" },
        { _id: 3, title: "Manage Folders" },
        { _id: 4, title: "Manage Enrollment" },
        { _id: 5, title: "Create Groups" },
        { _id: 6, title: "Customize Course Page" },
        { _id: 7, title: "Pazza Network Settings" },
    ];

    const [newFolder, setNewFolder] = useState<string>("");
    const [folderChecklist, setFolderChecklist] = useState<any[]>([]);
    const [editing, setEditing] = useState<any>(null);


    const initialize = () => {
        setInstructorView(client.instructorView(currentUser));
        setFolderChecklist(folders ? folders.map((f) => ({ _id: f._id, title: f.title, selected: false })) : []);
    }

    const addFolder = async () => {
        const folderResponse = await client.addFolder(cid + "", newFolder);
        setFolderChecklist([...folderChecklist, { ...folderResponse, selected: false }]);
        setFolders([...folders, folderResponse]);
        setNewFolder("");
    }

    const editFolder = async () => {
        const editedFolder = await client.editFolder(editing);
        setFolderChecklist(folderChecklist.map((f) => f._id === editedFolder._id ? {...editedFolder, selected: false} : f));
        setFolders(folderChecklist.map((f) => f._id === editedFolder._id ? editedFolder : f));
        setEditing(null);
    }

    const deleteSelected = async () => {
        const remainingFolders = await client.deleteFolders(cid + "", folderChecklist.filter((f) => f.selected).map((f) => f._id));
        setFolders(remainingFolders.map((f: any) => ({ _id: f._id, title: f.title, selected: false })));
        setFolderChecklist(folders);
    }

    useEffect(initialize, [currentUser, folders]);

    return (instructorView ?
        <div className="w-full relative top-0 h-full flex flex-col items-center">
            <div className="w-full top-0 h-15 bg-gray-200 flex gap-3 justify-center items-stretch">
                {headerTabs.map((t) =>
                    <div key={t._id} className={`relative max-w-1/10 hidden lg:block px-2 flex text-center overflow-hidden text-md ${t._id === 4 && "bg-gray-100"}`}>
                        {t.title}
                    </div>)}
            </div>
            <div className="w-6/10 h-full">
                <h2 className="text-2xl m-0 pt-4">Configure Class Folders</h2>
                <hr className="my-2" />
                <p className="text-md">When students add new posts, they will be required to specify one or more folders for their post.</p>

                <h3 className="text-lg font-semibold py-2 m-0">Create new folders:</h3>
                <div className="h-10 flex flex-row gap-2">
                    <input type="text"
                        placeholder="Add a folder..."
                        className="h-full py-2 px-3 w-4/10 border border-gray-200 rounded-sm"
                        value={newFolder}
                        onChange={(e) => setNewFolder(e.target.value)} />
                    <button
                        type="button"
                        className="h-full py-2 px-3 bg-cyan-600 border-none rounded-sm text-white font-semibold"
                        onClick={addFolder}>
                        Add folder
                    </button>
                </div>

                <h3 className="text-lg font-semibold py-2 m-0">Manage folders:</h3>
                <button
                    type="button" disabled={folderChecklist.length === 0}
                    className={`h-10 py-1 px-2 border-none rounded-sm font-semibold bg-cyan-600 text-white disabled:bg-gray-200 disabled:text-gray-400`}
                    onClick={deleteSelected}>
                    <FaTrash /> Delete selected
                </button>
                <hr className="bg-gray-100 my-3" />
                {folderChecklist.map((f) => f &&
                    <div key={f._id} className="w-full my-3 flex justify-between">
                        <label className="cursor-pointer w-5/10">
                            <input type="checkbox"
                                onChange={(e) => setFolderChecklist(folderChecklist.map((fo) => fo._id === f._id ? { ...fo, selected: e.target.checked } : fo))} />
                            {f._id === editing?._id ?
                                <input
                                    className="border border-gray-200 p-1 rounded-sm text-md w-8/10"
                                    type="text"
                                    value={editing.title}
                                    onChange={(e) => setEditing({ ...editing, title: e.target.value })} />
                                :
                                <span className="ms-1 bg-cyan-200 border-none rounded-sm text-cyan-800 py-1 px-2">{f.title}</span>}
                        </label>
                        <div className="flex gap-2">
                            {f._id === editing?._id ? <>
                                <button type="button" className="py-1 px-2 bg-cyan-600 text-white border-none rounded-sm text-md cursor-pointer"
                                    onClick={editFolder}>
                                    Save
                                </button>
                                <button type="button" className="py-1 px-2 bg-gray-200 border-none rounded-sm text-md cursor-pointer"
                                    onClick={() => setEditing(null)}>
                                    Cancel
                                </button> </>
                                :

                                <button type="button" className="py-1 px-2 bg-gray-200 border-none rounded-sm text-md cursor-pointer"
                                    onClick={() => setEditing(f)}>
                                    <FaPencil />  Edit
                                </button>}
                        </div>
                    </div>)}

            </div>
        </div> : <></>
    );
}