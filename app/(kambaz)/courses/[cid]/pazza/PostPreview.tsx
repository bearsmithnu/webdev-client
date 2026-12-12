"use client";
import { FaSquare } from "react-icons/fa6";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import parse from 'html-react-parser';

export default function PostPreview({ post }: { post: any }) {
    const pid = useSearchParams().get("post");
    const pathname = usePathname();
    const router = useRouter();

    const [thisPost, setThisPost] = useState<any>(null);

    useEffect(() => {setThisPost(post)}, [])

    return (
        <div className={
            `w-full relative cursor-pointer border-1 border-transparent border-b-gray-300 border-e-gray-300 
            h-25 overflow-hidden py-2 ps-4 pe-2 text-gray-800 flex grid grid-cols-5 
            gap-1 justify-between 
            ${pid === thisPost?._id ? " bg-cyan-100" : " bg-gray-50"}
            ${(!thisPost?.seen) && " border-s-5 border-s-cyan-600"}
            `}
            onClick={() => {router.push(`${pathname}?post=${thisPost?._id}`); }}>

            <div className="col-span-3 font-semibold ">
                {thisPost?.instructorPost && <span className="bg-gray-200 rounded-sm py-1 px-2 me-3"> <FaSquare className="text-orange-400 me-1" /> Instr</span>}
                {thisPost?.title}
            </div>
            <div className="col-span-2 font-medium text-gray-500 justify-self-end">{thisPost?.posted?.split("T")[1].split(".")[0]}</div>
            <div className="relative col-span-3 font-medium text-gray-800 place-self-start text-sm">{parse(` ${thisPost?.body}`)}</div>
        </div>
    )
}