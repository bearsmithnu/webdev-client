"use client";
import { redirect, useParams, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import * as client from "./client";
import RTE from "./RTE";
import Highlight from '@tiptap/extension-highlight';
import TextAlign from '@tiptap/extension-text-align';
import { useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { useRouter } from "next/navigation";
import { useAccountContext } from "@/app/(kambaz)/account/AccountContext";
import { usePazzaContext } from "./PazzaContext";
import Link from "next/link";

export default function PostCreator({ editId }: { editId: any }) {
    const { cid } = useParams();
    const pathname = usePathname();
    const router = useRouter();
    const { currentUser } = useAccountContext();
    const { folders, enrolled, instructorView } = usePazzaContext();

    // Only logged-in users can create posts.
    if (!currentUser) {
        router.push(pathname);
    }

    const [isQuestion, setIsQuestion] = useState(true);
    const [visibility, setVisibility] = useState("ALL");
    const [showVisibleTo, setShowVisibleTo] = useState(false);
    const [visibleTo, setVisibleTo] = useState<any[]>([]);
    const [postFolders, setPostFolders] = useState<client.Folder[]>([]);
    const [title, setTitle] = useState("");
    const [showError, setShowError] = useState(false);

    // Create the editor and make it watch for changes to the startingcontent so we can insert editor text.
    const [startingContent, setStartingContent] = useState("");
    const rteEditor = useEditor({
        extensions: [
            StarterKit,
            TextAlign.configure({
                types: ['heading', 'paragraph'],
            }),
            Highlight,
        ],
        content: startingContent
    }, [startingContent]);

    const toggleSelectedFolders = (fid: string) => {
        setPostFolders(postFolders?.map((f) => (f._id === fid ? { ...f, selected: !f.selected } : f)))
    }

    const submitPost = async () => {
        const newPostVisibility = showVisibleTo ? visibleTo.filter((u) => u.selected).map((u) => u._id) : visibleTo.map((u) => u._id);
        const newPostFolders = postFolders.filter((f) => f.selected).map((f) => f._id);

        // Error if required fields are missing.
        if ((!title) || newPostFolders.length === 0) {
            setShowError(true);
            return;
        }

        let newPost: any = {
            course: cid + "",
            title: title,
            body: rteEditor.getHTML(),
            user: currentUser?._id + "",
            type: isQuestion ? "QUESTION" : "NOTE",
            visibility: visibility,
            folders: newPostFolders
        };
        if (showVisibleTo) {
            newPost = { ...newPost, select: newPostVisibility };
        }

        // Create or update the post, then view it.
        if (editId) {
            await client.editPost(editId, newPost);
            redirect(`${pathname}?post=${editId}`);
        } else {
            const postId = await client.createPost(cid + "", newPost);
            // After creating a post, view it.
            redirect(`${pathname}?post=${postId}`);
        }
    }

    const cancel = () => {
        router.push(`${pathname}`);
    }

    const initialize = async () => {
        // Start out with none of the folders or students selected.
        setPostFolders(folders.map((f: any) => ({ ...f, selected: false })));
        const selectedData = enrolled.map((i) => ({ ...i, selected: false }));
        setVisibleTo(selectedData);

        // If we're editing a post, fill in all its initial values.
        if (editId) {
            const startValues = await client.getPostById(editId);
            setIsQuestion(startValues.type === "QUESTION");
            setPostFolders(folders.map((f: any) => startValues.folders.includes(f._id) ? { ...f, selected: true } : f));
            setTitle(startValues.title);
            setStartingContent(startValues.body);
        }
    }

    useEffect(() => { initialize(); }, [folders, enrolled]);


    return (
        <form className="relative w-full h-full bg-gray-200">
            <div className="h-15/100 bg-gray-50 flex flex-row p-2 justify-center items-stretch gap-4">
                <h6 className="text-gray-600 font-semibold text-lg p-0 m-0 place-self-center">Post Type*</h6>
                <label className="rounded-md py-4 px-3 flex flex-row" onClick={() => setIsQuestion(true)}>
                    <input type="radio" name="postType" id="postQuestion" className="place-self-start" defaultChecked={true} />
                    <div>
                        <span className="font-semibold">Question</span>
                        <br />
                        <span className="font-medium">If you need an answer</span>
                    </div>
                </label>
                <label className="rounded-md py-4 px-3 flex flex-row" onClick={() => setIsQuestion(false)}>
                    <input type="radio" name="postType" id="postNote" className="place-self-start" />
                    <div>
                        <span className="font-semibold">Note</span>
                        <br />
                        <span className="font-medium">If you don't need an answer</span>
                    </div>
                </label>
            </div>

            <div className="relative top-0 h-1/10 flex flex-row my-0 justify-center items-center gap-3">
                <h6 className="text-gray-600 font-semibold text-lg">Post to*</h6>
                <label onClick={() => { setShowVisibleTo(false); setVisibility("ALL"); }}>
                    <input type="radio" name="postTo" id="toClass" defaultChecked={true} />
                    Entire class
                </label>
                <label onClick={() => { setShowVisibleTo(true); setVisibility("SELECT"); }}>
                    <input type="radio" name="postTo" id="toIndivs" />
                    Individual students/instructors
                </label>
            </div>
            {showVisibleTo && <div className="relative top-0  flex justify-center items-center py-2">
                <select defaultValue="NONE" className=" w-2/10 overflow-scroll">
                    <option value={"NONE"}>Select one or more names</option>
                    <option value={"INSTRUCTORS"} className="w-full bg-gray-50 hover:bg-gray-100" onClick={() => setVisibility("INSTRUCTORS")}>
                        Instructors</option>
                </select>
            </div>}

            <div className="w-full py-2 m-0 flex justify-center">
                <label className="text-gray-600 font-semibold text-lg px-3">
                    Select folder(s)*
                    <div className="inline-flex flex-row gap-2 ms-2 my-1">
                        {postFolders.map((f: client.Folder) =>
                            <button type="button" id={f._id}
                                className={`folder px-2 py-1 border border-cyan-500 rounded-sm bg-cyan-500 text-white text-sm ${f.selected && "bg-cyan-600 border-cyan-600"}`}
                                onClick={() => toggleSelectedFolders(f._id)}>
                                {f.title}
                            </button>)}
                    </div>
                    {instructorView && <Link href={`${pathname}/manage`} className="block font-medium text-sm text-cyan-600">Manage and reorder folders</Link>}
                </label>
            </div>

            <label className="m-0 text-gray-600 font-semibold text-lg flex w-full justify-center gap-4 py-2"> Summary*
                <input type="text"
                    className="rounded-sm bg-gray-50 w-5/10 border border-gray-400"
                    placeholder="Enter a one-line summary, 100 characters or less"
                    minLength={1}
                    maxLength={100}
                    value={title}
                    onChange={(e) => setTitle(e.target.value)} />
            </label>

            <div className="relative flex flex-row w-full h-4/10 justify-center items-stretch gap-4 py-2 m-0">
                <div className="text-gray-600 font-semibold text-lg place-self-start">
                    Details*
                </div>
                <RTE editor={rteEditor} />
            </div>

            {showError && <p className="bg-red-200 p-2 rounded-sm">All fields marked with a * are required.</p>}
            <div className="flex flex-row w-full justify-center gap-4">
                <button type="button"
                    className="bg-cyan-600 border border-cyan-600 hover:bg-cyan-700 hover:border-cyan-700 rounded-sm font-semibold text-white px-3 py-2"
                    onClick={submitPost}
                >
                    Post my {isQuestion ? "Question" : "Note"} to {cid + ""}!
                </button>
                <button type="button"
                    className="bg-gray-200 border border-gray-600 text-gray-600 font-semibold rounded-sm px-3 py-2"
                    onClick={cancel}
                >
                    Cancel
                </button>
            </div>
        </form>

    );

}