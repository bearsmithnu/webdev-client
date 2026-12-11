"use client";
import Link from "next/link";
import { useAccountContext } from "../../../account/AccountContext";
import { useParams, usePathname } from "next/navigation";
import { LuSquareUserRound } from "react-icons/lu";
import { usePazzaContext } from "./PazzaContext";

export default function PazzaNav() {
    const { cid } = useParams();
    const path = usePathname();
    const pazzaHome = `/courses/${cid}/pazza`;
    const { currentUser } = useAccountContext();
    const { instructorView } = usePazzaContext();

    const navStyles = "hidden md:block border-none m-2 text-white font-semibold text-xl bg-transparent justify-self-center rounded-sm px-3 py-2 hover:bg-cyan-700";

    return (
        <nav className="relative top-0 h-16 shrink-0 bg-cyan-600 flex justify-items-center items-stretch gap-0 overflow-hidden text-nowrap">
            <h4 className="basis-4/10 place-self-center text-3xl font-semibold text-white ps-5">Pazza</h4>
            <div className="flex justify-between list-none w-full">
                <button type="button"
                    className={navStyles}
                >
                    {cid}
                </button>
                <Link
                    href={pazzaHome}
                    className={`${navStyles} ${path === pazzaHome ? "underline" : "no-underline"}`}
                >
                    Q & A
                </Link>
                <button type="button"
                    className={navStyles}
                >
                    Resources
                </button>
                <button type="button"
                    className={navStyles}
                >
                    Statistics
                </button>
                {instructorView && 
                <Link
                    href={pazzaHome + "/manage"}
                    className={`${navStyles} ${path === pazzaHome + "/manage" ? "underline" : "no-underline"}`}
                >
                    Manage Class
                </Link>
                 }

            </div>
            <div className="basis-3/10 max-w-3/10 flex justify-end">
                <button type="button" className={`${navStyles} text-nowrap overflow-hidden text-ellipsis`}>
                    <LuSquareUserRound className="inline"/> {currentUser?.firstName + " " + currentUser?.lastName}
                </button>
            </div>

        </nav>
    );
};