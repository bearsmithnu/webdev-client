import { useAccountContext } from "@/app/(kambaz)/account/AccountContext";
import { usePazzaContext } from "./PazzaContext";
import * as client from "./client";
import { useState, useEffect } from "react";
import RTE from "./RTE";
import Highlight from '@tiptap/extension-highlight';
import TextAlign from '@tiptap/extension-text-align';
import { useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import parse from 'html-react-parser';


export function Answers({ pid }: { pid: string }) {
    const { currentUser } = useAccountContext();
    const { instructorView } = usePazzaContext();

    const [studentAnswer, setStudentAnswer] = useState<any>(null);
    const [instructorAnswer, setInstructorAnswer] = useState<any>(null);

    const getAnswers = async () => {
        const { student, instructor } = await client.getPostAnswers(pid);
        setStudentAnswer(student);
        setInstructorAnswer(instructor);
    }

    const postAnswer = async (answer: string, type: string) => {
        const newAnswer = await client.postAnswer(pid, answer, type);
        if (type === "STUDENT") {
            setStudentAnswer(newAnswer);
        }
        if (type === "INSTRUCTOR") {
            setInstructorAnswer(newAnswer);
        }
    }

    const deleteAnswer = async (answer: any) => {
        const wasDeleted = await client.deleteAnswer(answer._id);

        if (!wasDeleted) {
            return;
        }
        if (answer.type == "STUDENT") {
            setStudentAnswer(null);
        }
        else {
            setInstructorAnswer(null);
        }
    }

    useEffect(() => { getAnswers(); }, []);

    return (
        <>
            {studentAnswer ?
                <>
                    <div className="relative w-full py-4 font-semibold text-xl">
                        <span className="bg-green-300 py-1 px-3 mx-3 text-white rounded-sm">S</span>
                        Students' Answer
                    </div>
                    <AnswerViewer a={studentAnswer} onDelete={() => deleteAnswer(studentAnswer)} /> </>
                :
                (currentUser?.role == "STUDENT" || currentUser?.role == "USER") && <>
                    <div className="relative w-full py-4 font-semibold text-xl">
                        <span className="bg-green-300 py-1 px-3 mx-3 text-white rounded-sm">S</span>
                        Students' Answer
                    </div>
                    <AddResponse onSubmit={(a) => { postAnswer(a, "STUDENT"); }} placeholderText="Click to start off the answer..." />
                </>
            }

            {instructorAnswer ?
                <>
                    <div className="relative w-full py-4 font-semibold text-xl">
                        <span className="bg-orange-400 py-1 px-3 mx-3 text-white rounded-sm">i</span>
                        Instructors' Answer
                    </div>
                    <AnswerViewer a={instructorAnswer} onDelete={() => deleteAnswer(instructorAnswer)} />
                </>
                :
                instructorView && <>
                    <div className="relative w-full py-4 font-semibold text-xl">
                        <span className="bg-orange-400 py-1 px-3 mx-3 text-white rounded-sm">i</span>
                        Instructors' Answer
                    </div>
                    <AddResponse onSubmit={(a) => { postAnswer(a, "INSTRUCTOR"); }} placeholderText="Click to add the instructors' answer..." />
                </>
            }
        </>
    );
}

function AnswerViewer({ a, onDelete }: { a: any; onDelete: () => void }) {
    const { instructorView, enrolled } = usePazzaContext();
    const { currentUser } = useAccountContext();

    const [answer, setAnswer] = useState<any>({ _id: "", user: "", name: "", body: "", posted: "", edited: false });
    const [editing, setEditing] = useState(false);
    const [answerTs, setAnswerTs] = useState<string[]>([]);


    const rteEditor = useEditor({
        extensions: [
            StarterKit,
            TextAlign.configure({
                types: ['heading', 'paragraph'],
            }),
            Highlight,
        ],
        content: answer.body
    }, [answer]);

    const submitEdits = async () => {
        const newAnswer = await client.editAnswer(answer._id, rteEditor.getHTML());
        setAnswer(newAnswer);
        setEditing(false);
    }

    const fillAnswerDetails = () => {
        const userDetails = enrolled?.find((e) => e._id === a.user);
        if (userDetails) {
            setAnswer({ ...a, name: userDetails.name });
        }
        else { setAnswer(a); }

        setAnswerTs(a.posted.split("T"));
    }

    useEffect(() => fillAnswerDetails, [a, enrolled]);

    return (
        <>
            {editing ?
                <span className="p-3"><RTE editor={rteEditor} /></span>
                :
                <div className="m-3">
                    {parse(` ${answer.body}`)}
                </div>}
            {editing ?
                <div className="w-full bg-gray-100 p-2">
                    <button
                        type="button"
                        className="bg-cyan-500 hover:bg-cyan-600 border-none rounded-sm text-white text-md font-semibold py-2 px-3 me-2"
                        onClick={() => { submitEdits(); }}>
                        Save
                    </button>
                    <button
                        type="button"
                        className="bg-gray-300 hover:bg-gray-400 border-none rounded-sm text-gray-800 text-md font-semibold py-2 px-3 me-2"
                        onClick={() => { setEditing(false); }}>
                        Cancel
                    </button>
                </div>
                :
                <div className="w-full bg-gray-100 p-2">
                    {(instructorView || currentUser?.role === "STUDENT") &&
                        <button
                            type="button"
                            className="bg-cyan-500 hover:bg-cyan-600 border-none rounded-sm text-white text-md font-semibold py-2 px-3 me-2"
                            onClick={() => setEditing(true)}>
                            Edit
                        </button>
                    }
                    {(instructorView || currentUser?._id === a.user) &&
                        <select className="py-1 border-none" value={"ACTIONS"} onChange={() => { }}>
                            <option value="ACTIONS">Actions</option>
                            <option value="EDIT" onClick={() => { setEditing(true) }}>Edit</option>
                            <option value="DELETE" onClick={onDelete}>Delete</option>
                        </select>
                    }

                    <span className="float-right">Updated at {answerTs[1]} on {answerTs[0]} by {answer.name}</span>
                    <div className="clear-both" />
                </div>}
        </>
    );
}


function AddResponse({ onSubmit, placeholderText }: { onSubmit: (data: any) => void; placeholderText: string }) {
    const [adding, setAdding] = useState(false);

    const rteEditor = useEditor({
        extensions: [
            StarterKit,
            TextAlign.configure({
                types: ['heading', 'paragraph'],
            }),
            Highlight,
        ]
    });

    return (
        <>
            {adding ?
                <>
                    <span className="p-3"><RTE editor={rteEditor} /></span>
                    <div className="w-full bg-gray-100 p-2">
                        <button
                            type="button"
                            className="bg-cyan-500 hover:bg-cyan-600 border-none rounded-sm text-white text-md font-semibold py-2 px-3 me-2"
                            onClick={() => { onSubmit(rteEditor.getHTML()); setAdding(false); rteEditor.commands.clearContent(); }}>
                            Save
                        </button>
                        <button
                            type="button"
                            className="bg-gray-300 hover:bg-gray-400 border-none rounded-sm text-gray-800 text-md font-semibold py-2 px-3 me-2"
                            onClick={() => setAdding(false)}>
                            Cancel
                        </button>
                    </div>
                </>
                :
                <input type="text"
                    placeholder={placeholderText}
                    className="mx-3 mb-2 py-2 px-3 w-4/10 border border-gray-200 rounded-sm"
                    onClick={() => setAdding(true)} />
            }
        </>
    );
}



export function FollowUps(
    { pid }: { pid: string }) {
    const { currentUser } = useAccountContext();
    const [discussion, setDiscussion] = useState<any[]>([]);

    const getFollowUps = async () => {
        const followUps = await client.getDiscussion(pid);
        setDiscussion(followUps);
    }

    const postFollowUp = async (data: any) => {
        const newFollowUp = await client.addDiscussion(pid, data);
        setDiscussion([newFollowUp, ...discussion]);

    }

    const deleteDiscussion = async (did: any) => {
        await client.deleteDiscussion(did);
        setDiscussion(discussion.filter((disc: any) => disc._id !== did));
    }

    useEffect(() => { getFollowUps(); }, [pid]);

    return (
        <>
            <div className="relative w-full py-4 px-2 font-semibold text-xl">
                Follow-up discussions
            </div>
            <AddResponse onSubmit={(d) => postFollowUp(d)} placeholderText="Click to start a new follow-up discussion..." />
            {discussion?.map((d) =>
                <Discussion
                    followUp={d}
                    key={d._id}
                    onDelete={() => deleteDiscussion(d._id)} />)}
        </>
    );

}


function Discussion({ followUp, onDelete }: { followUp: any; onDelete: () => void }) {
    const { currentUser } = useAccountContext();
    const { instructorView, enrolled } = usePazzaContext();

    const [d, setD] = useState<any>({ _id: "", body: "", user: "", posted: "", resolved: false, replies: [] });
    const [resolved, setResolved] = useState(false);
    const [editing, setEditing] = useState(false);

    const initialize = () => {
        const userName = enrolled?.find((e) => e._id === followUp.user)?.name;
        setD({ ...followUp, user: userName, replies: followUp.replies ?? [] });
        setResolved(followUp.resolved);
    }

    const toggleResolved = async () => {
        const nowResolved = await client.toggleResolved(d._id);
        setD({ ...d, resolved: nowResolved });
        setResolved(!resolved);
    }

    const postReply = async (rep: any) => {
        const newReply = await client.postReply(d._id, { replyTo: d._id, body: rep });
        setD({ ...d, replies: [...d.replies, newReply] });
    }

    const deleteDiscussion = async (did: any) => {
        await client.deleteDiscussion(did);
        setD({ ...d, replies: d.replies?.filter((reps: any) => reps._id !== did) });
    }

    const rteEditor = useEditor({
        extensions: [
            StarterKit,
            TextAlign.configure({
                types: ['heading', 'paragraph'],
            }),
            Highlight,
        ],
        content: d.body
    }, [d]);

    const submitEdits = async (discText: any) => {
        const newDiscussion = await client.editDiscussion(d._id, discText);
        setD({ ...newDiscussion, user: d.user, replies: d.replies });
    }

    useEffect(initialize, [followUp, enrolled]);

    return (
        <div className="p-2">
            <span className="bg-gray-400 p-2 rounded-sm text-white">
                <label><input type="radio" checked={resolved} onChange={toggleResolved} /> {"  "} Resolved</label>
                <label><input type="radio" checked={!resolved} onChange={toggleResolved} /> {"  "} Unresolved</label>
            </span>

            <br />
            <div className="relative mt-2 border border-gray-200 rounded-sm">
                {(instructorView || currentUser?._id === d.user) &&
                    <select className="relative float-right top-0 py-1 border-none" value={"ACTIONS"} onChange={() => { }}>
                        <option value="ACTIONS">Actions</option>
                        <option value="EDIT" onClick={() => { setEditing(true) }}>Edit</option>
                        <option value="DELETE" onClick={onDelete}>Delete</option>
                    </select>}

                {editing ?
                    <>
                        <RTE editor={rteEditor} />
                        <div className="w-full bg-gray-100 p-2">
                            <button
                                type="button"
                                className="bg-cyan-500 hover:bg-cyan-600 border-none rounded-sm text-white text-md font-semibold py-2 px-3 me-2"
                                onClick={() => { submitEdits(rteEditor.getHTML()); setEditing(false); }}>
                                Save
                            </button>
                            <button
                                type="button"
                                className="bg-gray-300 hover:bg-gray-400 border-none rounded-sm text-gray-800 text-md font-semibold py-2 px-3 me-2"
                                onClick={() => setEditing(false)}>
                                Cancel
                            </button>
                        </div>
                    </>
                    :
                    <>
                        <span className="font-semibold text-lg">{d.user}</span> <span className="mx-4 text-gray-400">{d.posted}</span>
                        <div className="ps-2 pt-2 clear-both">{parse(` ${d.body}`)}</div>
                    </>}

                {d.replies?.map((dr: any) =>
                    <Reply
                        r={dr}
                        key={dr._id}
                        onDelete={() => deleteDiscussion(dr._id)} />)}

                <div className="bg-gray-200 pt-2 mt-2 w-full rounded-sm">
                    <AddResponse onSubmit={(r) => postReply(r)} placeholderText="Reply to this discussion" />
                </div>
            </div>
        </div>
    )
}

function Reply({ r, onDelete }: { r: any; onDelete: () => void }) {
    const { currentUser } = useAccountContext();
    const { instructorView, enrolled } = usePazzaContext();
    const [reply, setReply] = useState<any>({ _id: "", body: "", user: "", posted: "", replies: [] });
    const [editing, setEditing] = useState(false);


    const postReply = async (rep: any) => {
        const newReply = await client.postReply(reply._id, { replyTo: reply._id, body: rep });
        setReply({ ...reply, replies: [...reply.replies, newReply] });
    }

    const deleteReply = async (rid: string) => {
        await client.deleteDiscussion(rid);
        setReply({ ...reply, replies: reply.replies?.filter((reps: any) => reps._id !== rid) });
    }

    const initialize = async () => {
        const replies = await client.getDiscussionReplies(r._id);
        const userName = enrolled?.find((e) => e._id === r.user)?.name;
        setReply({ ...r, user: userName, replies: replies });
    }

    const rteEditor = useEditor({
        extensions: [
            StarterKit,
            TextAlign.configure({
                types: ['heading', 'paragraph'],
            }),
            Highlight,
        ],
        content: reply.body
    }, [reply]);

    const submitEdits = async (discText: any) => {
        const newDiscussion = await client.editDiscussion(reply._id, discText);
        setReply({ ...newDiscussion, user: reply.user, replies: reply.replies });
    }

    useEffect(() => { initialize(); }, [r, enrolled]);
    return (
        <div className="relative mt-2 border border-gray-200 rounded-sm px-2 ps-2 bg-gray-50 hover:bg-gray-100">
            {(instructorView || currentUser?._id === reply.user) &&
                <select className="relative float-right top-0 py-1 border-none" value={"ACTIONS"} onChange={() => { }}>
                    <option value="ACTIONS">Actions</option>
                    <option value="EDIT" onClick={() => { setEditing(true) }}>Edit</option>
                    <option value="DELETE" onClick={onDelete}>Delete</option>
                </select>}

            {editing ?
                <>
                    <RTE editor={rteEditor} />
                    <div className="w-full bg-gray-100 p-2">
                        <button
                            type="button"
                            className="bg-cyan-500 hover:bg-cyan-600 border-none rounded-sm text-white text-md font-semibold py-2 px-3 me-2"
                            onClick={() => { submitEdits(rteEditor.getHTML()); setEditing(false); }}>
                            Save
                        </button>
                        <button
                            type="button"
                            className="bg-gray-300 hover:bg-gray-400 border-none rounded-sm text-gray-800 text-md font-semibold py-2 px-3 me-2"
                            onClick={() => setEditing(false)}>
                            Cancel
                        </button>
                    </div>
                </>
                :
                <>
                    <span className="font-semibold text-lg">{reply.user}</span> <span className="mx-4 text-gray-400">{reply.posted}</span>
                    <div className="ps-2 pt-2 clear-both">{parse(` ${reply.body}`)}</div>
                </>}


            {reply?.replies?.map((rr: any) =>
                <Reply r={rr} key={rr._id}
                    onDelete={() => deleteReply(rr._id)} />)}
            <div className="pt-1 w-full rounded-sm">
                <AddResponse onSubmit={(t) => { postReply(t); }} placeholderText="Add a new reply to this thread" />
            </div>
        </div>
    )
}