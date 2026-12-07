"use client";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import * as client from "./client";

export default function AtAGlance() {
    const { cid } = useParams();
    const [overview, setOverview] = useState<any>({});

    const getOverview = async () => {
        setOverview(await client.getCourseOverview(cid + ""));
    }

    useEffect(() => { getOverview(); }, []);
    return (
        <div className="flex flex-col">
            <div className="font-4xl w-full">Class At A Glance</div>
            <div className="flex flex-row gap-2 justify-between m-4 w-full">
                <div>
                    {overview?.unread} Unread Posts
                    <br />
                    {overview?.unanswered} Unanswered Questions
                </div>
                <div className="grow-1">
                    {overview?.totalPosts} Total Posts
                    <br />
                    {overview?.totalAnswers?.student} students' responses
                    <br />
                    {overview?.totalAnswers?.instructor} instructors' responses
                </div>
            </div>
        </div>
    );
}