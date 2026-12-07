"use client";
import Link from "next/link";
import { useAccountContext } from "../../../account/AccountContext";
import { useParams, usePathname } from "next/navigation";
import { useState } from "react";
import { LuSquareUserRound } from "react-icons/lu";

export default function PazzaNav() {
    const { cid } = useParams();
    const path = usePathname();
    const pazzaHome = `/courses/${cid}/pazza`;
    const { currentUser } = useAccountContext();

    const [navItems, setNavItems] = useState<any[]>([
        { title: "" + cid,},
        { title: "Q & A", 
            href: pazzaHome},
        { title: "Resources" },
        { title: "Statistics" },
        { title: "Manage Class", 
            href: `${pazzaHome}/manage` },
        { title: "" + currentUser?.firstName + " " + currentUser?.lastName, 
            image: <LuSquareUserRound className="relative top-1" /> }
    ]);

    return (
        <nav className="relative top-0 h-16 bg-cyan-600 flex place-items-center gap-0">
            <h4 className="h-full basis-3/10 flex justify-items-start items-center text-3xl font-semibold text-white ps-5">Pazza</h4>
            <div className="basis-7/10 flex justify-between list-none me-5">
                {navItems.map((i, index) => <Link
                    key={"nav" + index}
                    className={`block text-white place-self-center font-semibold sm:text-md md:text-lg lg:text-xl hover:bg-cyan-500 ${path === i.href ? "underline" : "no-underline"}`}
                    href={i.href ?? pazzaHome}
                >
                    {i.image}
                    {" "}
                    {i.title}
                </Link>)}
            </div>

        </nav>
    );
};