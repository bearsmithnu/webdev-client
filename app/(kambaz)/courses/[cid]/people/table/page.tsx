"use client";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import * as client from "../../../client";
import PeopleTable from "../Table";

export default function TablePage() {
  const { cid } = useParams();

  const [enrolled, setEnrolled] = useState<client.User[]>([]);

  const getEnrolled = async () => {
    const people = await client.findEnrollmentsInCourse(cid + "");
    setEnrolled(people);
  }

  useEffect(() => {getEnrolled();}, []);

  return (
    <PeopleTable users={enrolled} fetchUsers={() => {getEnrolled()}} />
  );
}
