"use client";
import { useState } from "react";
import * as client from "./client";
import parse from 'html-react-parser';
import { useEffect } from "react";
import { usePazzaContext } from "./PazzaContext";
import { useAccountContext } from "../../../account/AccountContext";
import { useParams, usePathname, useRouter } from "next/navigation";
import { Answers, FollowUps } from "./Discussion";

export default function ViewPost(
    { pid }: { pid: string }) {
    const { cid } = useParams();
    const { currentUser } = useAccountContext();
    const router = useRouter();
    const path = usePathname();
    const { posts, setPosts, folders, setFolders, selectedFolder, setSelectedFolder, instructorView, enrolled } = usePazzaContext();

    const [post, setPost] = useState<any>(null);
    const [postedBy, setPostedBy] = useState<string>("");
    const [postFolders, setPostFolders] = useState<any[]>([]);

    const fillPostDetails = async () => {
        const thisPost = await client.getPostById(pid);
        setPost(thisPost);

        // Get the details of the user who posted this.
        const poster = enrolled?.find((e) => e._id === thisPost.user);
        setPostedBy(poster?.name ?? "");

        // Get the folders this post is in.
        const postFolders = folders.filter((f) => thisPost.folders.includes(f._id))
        setPostFolders(postFolders);

        // Make sure that the wrong folder is never highlighted.
        if (!thisPost.folders.includes(selectedFolder)) {
            setSelectedFolder(null);
        }

        // Alert the server that we have viewed this post.
        // If this post was newly viewed, increment its number of views and decrement the number of unread posts in all the folders it's in.
        if ((await client.viewPost(pid)) === 1) {
            setPost({ ...thisPost, views: thisPost.views + 1, seen: true });
            setPosts(posts.map((p) => p._id === thisPost._id 
            ? 
            { ...thisPost, views: thisPost.views + 1, seen: true }
             : 
             p));
            setFolders(
                folders.map((f) =>
                    thisPost.folders.includes(f._id)
                        ?
                        { ...f, unread: f.unread - 1 }
                        :
                        f));
        }
    }

    const onDelete = async () => {
        if (await client.deletePost(pid)) {
            setPosts(posts.filter((p) => p._id !== pid));
            router.push(`/courses/${cid}/pazza`);
        }
    }

    useEffect(() => { fillPostDetails(); }, [pid, enrolled]);

    return (
        <div className="w-full flex flex-col bg-gray-50 items-stretch overflow-scroll">
            <div className="flex flex-row h-1/15 bg-gray-200 justify-between items-start font-semibold p-2">
                <div className="text-nowrap overflow-hidden text-ellipsis me-2">
                    {post?.type === "QUESTION" ? "Question" : "Note"} @{pid}
                </div>
                <div className="bg-gray-400 text-white text-sm p-2 rounded-sm self-center text-nowrap overflow-hidden text-ellipsis">
                    {post?.views} views
                </div>
            </div>

            <div className="text-3xl font-bold px-2">
                {post?.title}
            </div>
            <p className="text-sm font-medium px-2">
                Posted at {(post?.posted?.split("T")[1].split(".")[0])} by {postedBy}
            </p>
            <div className="text-md font-medium px-2">{parse(` ${post?.body}`)}</div>

            <div className="flex w-full flex-row justify-start font-medium gap-2 p-2">
                {postFolders?.map((f: client.Folder) =>
                    <div key={f._id} className={`${f.selected ? "bg-cyan-600" : "bg-cyan-500"} rounded-sm px-2 py-1 text-white`}>
                        {f.title}
                    </div>
                )}
            </div>

            {(currentUser?._id === post?.user || instructorView) && <div className="w-full bg-gray-200 p-2">
                <button type="button"
                    className="bg-cyan-600 hover:bg-cyan-700 border-none rounded-sm text-white text-md font-semibold py-2 px-3 me-2"
                    onClick={() => router.push(`${path}?post=${pid}&create=true`)}
                >
                    Edit
                </button>
                {(instructorView || currentUser?._id === post.user) &&
                    <select className="py-1 border-none" value={"ACTIONS"} onChange={() => { }}>
                        <option value="ACTIONS">Actions</option>
                        <option value="EDIT" onClick={() => { router.push(`${path}?post=${pid}&create=true`); }}>Edit</option>
                        <option value="DELETE" onClick={onDelete}>Delete</option>
                    </select>
                }
            </div>}

            {post?.type === "QUESTION" &&
                <Answers pid={pid} />
            }
            <FollowUps pid={pid} />

        </div>
    )
}