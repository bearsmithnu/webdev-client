"use client";
import PostsSidebar from "./PostsSidebar";
import PostCreator from "./PostCreator";
import ViewPost from "./ViewPost";
import AtAGlance from "./AtAGlance";
import { useSearchParams } from "next/navigation";
import FolderFilters from "./FolderFilters";

export default function PazzaQAndA() {
    const searchParams = useSearchParams();
    const create = searchParams.get("create");
    const pid = searchParams.get("post");


    return (
        <>
            <FolderFilters />
            <div className="flex flex-row w-full h-full">
                <PostsSidebar />
                {create ?
                    <PostCreator editId={pid} />
                    :
                    (pid ?
                        <ViewPost pid={pid} />
                        : <AtAGlance />)
                }
            </div>
        </>
    );
}