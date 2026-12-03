"use client";
import { useEffect, useState } from "react";
import { FaUserCircle, FaPencilAlt, FaCheckCircle } from "react-icons/fa";
import { IoCloseSharp } from "react-icons/io5";
import * as client from "../../../account/client";
import { useAccountContext } from "../../../account/AccountContext";
import { useRouter } from "next/navigation";

export default function PeopleDetails({
    uid,
    onClose,
}: {
    uid: string | null;
    onClose: () => void;
}) {
    const router = useRouter();
    const {currentUser, setCurrentUser} = useAccountContext();
    const [user, setUser] = useState<any>({});

    const fetchUser = async () => {
        if (!uid) return;
        const user = await client.findUserById(uid);
        setUser(user);
    };

    const deleteUser = async (uid: string) => {
        await client.deleteUser(uid);
        if (uid === currentUser?._id) {
            setCurrentUser(null);
            router.push("/account/signin");
        }
        onClose();
    };

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [role, setRole] = useState("");
    const [editing, setEditing] = useState(false);

    const saveUser = async () => {
        const [firstName, lastName] = name.split(" ");
        const updatedUser = { ...user, firstName, lastName, email: email ?? user.email, role: role ?? user.role };
        await client.updateUser(updatedUser);
        setUser(updatedUser);
        setEditing(false);
        onClose();
    };

    useEffect(() => { if (uid) fetchUser(); }, [uid]);

    if (!uid) return null;
    return (
        <div className="wd-people-details fixed top-0 end-0 bottom-0 z-20 w-full max-w-sm bg-white p-4 shadow">
            <button type="button" onClick={onClose} className="wd-close-details absolute end-2 top-2">
                <IoCloseSharp className="text-3xl" />
            </button>
            <div className="mt-2 text-center">
                <FaUserCircle className="me-2 text-4xl text-neutral-500" />
            </div>
            <hr />
            {editing ?
                <FaCheckCircle className="text-green-600 float-end" onClick={() => saveUser()} />
                :
                <FaPencilAlt className="cursor-pointer text-blue-600 float-end me-2 mt-2"
                    onClick={() => {
                        setName(user.firstName + " " + user.lastName);
                        setEmail(user.email);
                        setRole(user.role);
                        setEditing(true);
                    }} />}
            <div className="wd-name text-lg text-red-700">
                {editing ?
                    <input type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        onKeyDown={(e) => { e.key === "Enter" && saveUser(); }}
                        className="border rounded border-gray-200"
                    />
                    :
                    user.firstName + " " + user.lastName}
            </div>
            <b>Email:</b> <span>
                {editing ?
                    <input type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        onKeyDown={(e) => { e.key === "Enter" && saveUser(); }} />
                    :
                    user.email}
            </span>
            <br />
            <b>Roles:</b> <span className="wd-roles">
                {editing ?
                    <select
                        defaultValue={user.role}
                        className="mb-2 w-full rounded border border-neutral-300 px-3 py-2"
                        onChange={(e) => setRole(e.target.value)}
                    >
                        <option value="USER">User</option>
                        <option value="ADMIN">Admin</option>
                        <option value="FACULTY">Faculty</option>
                        <option value="STUDENT">Student</option>
                    </select>
                    :
                    user.role
                }</span>
            <br />
            <b>Login ID:</b> <span className="wd-login-id">{user.loginId}</span>
            <br />
            <b>Section:</b> <span className="wd-section">{user.section}</span>
            <br />
            <b>Total Activity:</b>{" "}
            <span className="wd-total-activity">{user.totalActivity}</span>
            <br /><br />

            <button
                type="button"
                onClick={() => deleteUser(uid)}
                className="wd-delete float-end border rounded bg-red-600 px-3 py-1 text-sm text-white"
            >
                Delete
            </button>
            <button
                type="button"
                onClick={onClose}
                className="wd-cancel float-end me-2 border rounded bg-neutral-200 px-3 py-1 text-sm"
            >
                Cancel
            </button>

        </div>
    );
}