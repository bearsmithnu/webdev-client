"use client";
import AssignmentEditor from "../AssignmentEditor";
import { useEffect, useState } from "react";
import * as client from "../../../client";
import { useParams, useRouter } from "next/navigation";

export default function AssignmentPage() {
  const {aid} = useParams();
  const [assignment, setAssignment] = useState<client.Assignment>(client.emptyAssignment);
  const router = useRouter();

  const getAssn = async () => {
    const assn = await client.findAssignmentById(aid + "");
    setAssignment(Object.assign(assignment, assn));
  }

  useEffect(() => {getAssn();}, []);
  
  return (
    <AssignmentEditor startingAssn={assignment} onClose={() => router.push("./")}/>
  );
}
