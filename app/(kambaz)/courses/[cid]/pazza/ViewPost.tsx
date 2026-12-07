"use client";
import { useState } from "react";
import * as client from "./client";
import * as accountClient from "../../../account/client";
import parse from 'html-react-parser';
import { useEffect } from "react";
import { usePazzaContext } from "./PazzaContext";

export default function ViewPost(
    { pid }: { pid: string }) {
    const { folders, instructors } = usePazzaContext();
    const [post, setPost] = useState<any>(null);
    const [instructorPost, setInstructorPost] = useState(false);

    const [postedBy, setPostedBy] = useState<any>(null);
    const [postFolders, setPostFolders] = useState<any[]>([]);
    const [answers, setAnswers] = useState<any>({ student: null, instructor: null });

    const fillPostDetails = async () => {
        const thisPost = await client.getPostById(pid);
        setPost(thisPost);
        setInstructorPost(instructors.some((i) => i._id === thisPost.user));
        const poster = await accountClient.findUserById(thisPost.user);
        setPostedBy(poster);
        const postFoldahs = await client.getPostFolders(thisPost._id);
        setPostFolders(postFoldahs);

        client.viewPost(pid);
    }

    useEffect(() => { fillPostDetails(); }, [folders, instructors]);

    return (
            <div className="w-full flex flex-col bg-gray-50 items-stretch">
                <div className="flex flex-row h-1/15 bg-gray-200 justify-between items-start font-semibold p-2">
                    <div>{post?.type === "QUESTION" ? "Question" : "Note"} @{pid}</div>
                    <div className="bg-gray-400 text-white text-sm p-2 rounded-sm self-center">{post?.views} views</div>
                </div>

                <div className="text-3xl font-bold px-2">{post?.title}</div>
                <p className="text-sm font-medium px-2">Posted at {(post?.posted?.split("T")[1])} by {postedBy?.firstName} {postedBy?.lastName}</p>
                {parse(`<p className="text-md font-medium px-2">${post?.body}</p>`)}

                <div className="flex w-full flex-row justify-start font-medium gap-2 py-2">
                    {postFolders.length > 0 && postFolders.map((f: client.Folder) =>
                        <div key={f._id} className={`${f.selected ? "bg-cyan-600" : "bg-cyan-500"} rounded-sm px-2 py-1 text-white`}>{f.title}</div>
                    )}
                </div>

                <div className="w-full bg-gray-200 p-2">
                    <button type="button" className="bg-cyan-700 border-none rounded-sm text-white text-md font-semibold py-2 px-3">
                        Edit

                    </button>
                </div>

                {post?.type === "QUESTION" &&
                    <>
                        <StudentAnswer pid={pid} />
                        <InstructorAnswer pid={pid} />
                    </>}

                <FollowUps pid={pid} />

            </div>
    )
}


function StudentAnswer(
    { pid }: { pid: string }) {

    return (
        <h3>student</h3>
    );
}

function InstructorAnswer(
    { pid }: { pid: string }) {

    return (
        <h3>instructor</h3>
    );

}

function FollowUps(
    { pid }: { pid: string }) {

    return (
        <h4>discuss</h4>
    );

}