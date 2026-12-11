"use client";
import { ReactNode, useState , useEffect} from "react";
import PazzaNav from "./PazzaNav";
import { PazzaProvider } from "./PazzaContext";
import * as client from "./client";
import { useParams } from "next/navigation";
import { useAccountContext } from "../../../account/AccountContext";

export default function PazzaWrapper({ children }: { children: ReactNode }) {
    const { cid } = useParams();
    const { currentUser } = useAccountContext(); 
    const [posts, setPosts] = useState<any[]>([]);
    const [folders, setFolders] = useState<any[]>([]);
    const [selectedFolder, setSelectedFolder] = useState<string | null>(null);
    const [enrolled, setEnrolled] = useState<any[]>([]);
    const [instructorView, setInstructorView] = useState(false);
    
    const setContext = async () => {
            const postData = await client.getPosts({ cid: cid + "", folder: null });
            setPosts(postData);
    
            const folderData = await client.getCourseFolders(cid + "");
            setFolders(folderData);
    
            const userData = await client.getCourseUsers(cid + "");
            setEnrolled(userData);
    
            setInstructorView(client.instructorView(currentUser));
        }
    
    useEffect(() => { setContext(); }, [currentUser]);
    return (
        <div className="w-1/1 h-screen bg-gray-100 flex flex-col">
            <PazzaProvider context={{
                  posts, setPosts,
                  folders, setFolders,
                  selectedFolder, setSelectedFolder,
                  enrolled, setEnrolled,
                  instructorView, setInstructorView
                }}>
                <PazzaNav />
                {children}
            </PazzaProvider>
        </div>
    );
}