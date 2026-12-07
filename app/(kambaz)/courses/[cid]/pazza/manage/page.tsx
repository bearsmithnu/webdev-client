"use client";
import { useAccountContext } from "../../../../account/AccountContext";
import { redirect } from "next/navigation";

export default function ManageClass() {
    const { currentUser } = useAccountContext();

    if (currentUser?.role !== "ADMIN") {
        redirect("../");
    }

    return (
        <h1>Manage the class</h1>
    );
}