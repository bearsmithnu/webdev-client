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
        <div className="flex flex-col w-full">
            <div className="font-6xl w-full">Class At A Glance</div>
            <div className="flex flex-row gap-2 justify-between m-4">
                <div>
                    {overview?.unread} Unread Posts
                    <br />
                    {overview?.unanswered} Unanswered Questions
                </div>
                <div className="">
                    {overview?.totalPosts} Total Posts
                    <br />
                    {overview?.totalAnswers?.student} students' responses
                    <br />
                    {overview?.totalAnswers?.instructor} instructors' responses
                    <br />
                    {overview?.enrolled} enrolled
                </div>
            </div>
        </div>
    );
}