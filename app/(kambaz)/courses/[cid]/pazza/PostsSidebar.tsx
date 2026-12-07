"use client";
import { useParams, usePathname, useRouter, useSearchParams } from "next/navigation";
import * as client from "./client";
import { useEffect, useState } from "react";
import { GoTriangleRight, GoTriangleLeft } from "react-icons/go";
import { FaFile } from "react-icons/fa";
import PostPreview from "./PostPreview";
import { usePazzaContext } from "./PazzaContext";

export default function PostsSidebar() {
    const { cid } = useParams();
    const [expanded, setExpanded] = useState(true);
    const [query, setQuery] = useState<string>("");
    const [posts, setPosts] = useState<any[]>([]);
    const { selectedFolder } = usePazzaContext();

    
    const getPosts = async () => {
        const data = await client.getPosts({ cid: cid + "", folder: selectedFolder});
        setPosts(data);
    }

    // TODO ADD QUERYING ----------------------------------------------------

    useEffect(() => { getPosts(); }, [selectedFolder]);
    return (
        <div className={`relative left-0 bg-gray-200 h-full overflow-auto ${expanded ? "basis-4/10" : "basis-1/20"}`}>
            <ul className="w-full h-10 m-0 p-0 border-b-1 border-gray-300 flex flex-row gap-2 justify-start items-center list-none">
                <li className="self-stretch border-e-1 border-gray-300">
                    {expanded ?
                        <GoTriangleLeft className="text-gray-800 text-3xl pt-2 mx-1" onClick={() => setExpanded(!expanded)} />
                        :
                        <GoTriangleRight className="text-gray-800 text-3xl pt-2 mx-1" onClick={() => setExpanded(!expanded)} />
                    }
                </li>
                {expanded && <SideBarHeading />}
            </ul>
            {expanded && <SideBarPosts query={query} setQuery={setQuery} onSubmit={getPosts} posts={posts} />}
        </div>
    );
}

function SideBarHeading() {
    return (
        <>
            <li>
                Unread
            </li>
            <li>
                Updated
            </li>
            <li>
                Unresolved
            </li>
            <li>
                Following
            </li>
        </>
    );
}

function SideBarPosts({
    posts,
    query,
    setQuery,
    onSubmit
}:
    {
        posts: any[];
        query: string;
        setQuery: (s: string) => void;
        onSubmit: () => void
    }) {
        const path = usePathname();
        const router = useRouter();

    return (
        <>
            <div className="bg-gray-400 h-15 w-full flex flex-row grow-1 items-stretch py-2 px-3 gap-3">
                <button className="border-none rounded-md bg-cyan-600 text-white px-3 py-1 text-md font-semibold" 
                onClick={() => router.push(`${path}?create=true`)}
                >
                    <FaFile />  New Post
                </button>
                <input type="text"
                    className={`border rounded-md border-gray-50 px-2 grow text-md bg-gray-50`}
                    placeholder="Search or add a post..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && onSubmit()}
                />
            </div>

            <div className="flex flex-col">
                {posts.map((p) => <PostPreview key={p._id} post={p} />)}
            </div>

        </>
    );
}