"use client";
import { useEffect, useState } from "react";
import { FaSquare } from "react-icons/fa6";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { usePazzaContext } from "./PazzaContext";

export default function PostPreview({ post }: { post: any }) {
    const pid = useSearchParams().get("post");
    const pathname = usePathname();
    const router = useRouter();
    const { instructors } = usePazzaContext();

    const [instructorPost, setInstructorPost] = useState(false);

    useEffect(() => {
        setInstructorPost(instructors.some((i) => i._id === post.user));
    }, [instructors]);

    return (
        <div className={`w-full cursor-pointer border-b-1 border-e-1 border-gray-300 h-25 
        py-2 ps-4 pe-2 text-gray-800 flex grid grid-cols-5 
        gap-1 justify-between ${pid === post._id ? "bg-cyan-100" : "bg-gray-50"}`}
            onClick={() => { router.push(`${pathname}?post=${post._id}`) }}>

            <div className="col-span-3 font-semibold ">
                {instructorPost && <span className="bg-gray-200 rounded-sm py-1 px-2 me-3"> <FaSquare className="text-orange-400 me-1" /> Instr</span>}
                {post.title}
            </div>
            <div className="col-span-2 font-medium text-gray-500 justify-self-end">{post.posted.split("T")[1]}</div>
            <div className="col-span-3 font-medium text-gray-800 place-self-start text-sm overflow-hidden">{post.body}</div>
            <div className="col-span-2 justify-self-end">{
                // TODO maybe delete
                //<BiSolidInfoSquare className="text-orange-400" />
            }</div>
        </div>
    )
}