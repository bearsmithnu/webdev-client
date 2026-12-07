"use client";
import PostsSidebar from "./PostsSidebar";
import PostCreator from "./PostCreator";
import ViewPost from "./ViewPost";
import AtAGlance from "./AtAGlance";
import { useParams, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { usePazzaContext } from "./PazzaContext";
import * as client from "./client";
import * as coursesClient from "../../client";

export default function PazzaQAndA() {
    const { cid } = useParams();

    const searchParams = useSearchParams();
    const create = searchParams.get("create");
    const pid = searchParams.get("post");

    const { setFolders, setStudents, setInstructors } = usePazzaContext();

    const getFolders = async () => {
        const folderData = await client.getCourseFolders(cid + "");
        setFolders(folderData);
        const studentData = await coursesClient.findEnrollmentsInCourse(cid + "");
        setStudents(studentData);
        const instructorData = await client.getCourseInstructors(cid + "");
        setInstructors(instructorData);
    }

    useEffect(() => {getFolders();}, []);
    return (
        <div className="flex flex-row w-full h-full">
            <PostsSidebar />
            {create ?
                
                <PostCreator />
                 :
                (pid ?
                    <ViewPost pid={pid} />
                    : <AtAGlance />)
            }
        </div>
    );
}