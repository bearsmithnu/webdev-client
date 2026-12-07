import { ReactNode } from "react";
import PazzaNav from "./PazzaNav";
import FolderFilters from "./FolderFilters";
import { PazzaProvider } from "./PazzaContext";

export default function PazzaWrapper({ children }: { children: ReactNode }) {

    return (
        <div className="w-1/1 h-screen bg-gray-100 flex flex-col">
            <PazzaNav />
            <PazzaProvider>
                <FolderFilters />
                {children}
            </PazzaProvider>
        </div>
    );
}