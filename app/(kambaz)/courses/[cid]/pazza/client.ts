import { axiosWithCredentials } from "../../../account/client";
const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;

export type Folder = {
    _id: string,
    selected: boolean,
    title: string
}

// COURSE CONTENT -----------------------------------------------------------------------------------------------

export function instructorView(currentUser: any) {
    return (currentUser && ["ADMIN", "FACULTY", "TA"].includes(currentUser?.role)) ?? false;
}

export async function getCourseOverview(cid: string) {
    const { data } = await axiosWithCredentials.get(`${HTTP_SERVER}/pazza/course/${cid}/overview`);
    return data;
}

export async function getCourseFolders(cid: string) {
    const { data } = await axiosWithCredentials.get(`${HTTP_SERVER}/pazza/course/${cid}/folders`);
    return data;
};

export async function getCourseUsers(cid: string) {
    const { data } = await axiosWithCredentials.get(`${HTTP_SERVER}/pazza/course/${cid}/users`);
    return data;
}

export async function getPosts(ctxt: { cid: string, folder: string | null }) {
    let path = ctxt.folder ? `${HTTP_SERVER}/pazza/folders/${ctxt.folder}` : `${HTTP_SERVER}/pazza/course/${ctxt.cid}`;
    const { data } = await axiosWithCredentials.get(path);
    return data;
}


// POSTS ---------------------------------------------------------------------------------------------------

export async function getPostById(pid: string) {
    const { data } = await axiosWithCredentials.get(`${HTTP_SERVER}/pazza/post/${pid}`);
    return data;
}

export async function createPost(cid: string, post: { course: string, title: string, body: string, user: string, visibleTo: string[], folders: string[] }) {
    const { data } = await axiosWithCredentials.post(`${HTTP_SERVER}/pazza/course/${cid}`, post);
    return data;
}

export async function deletePost(pid: string) {
    const { data } = await axiosWithCredentials.delete(`${HTTP_SERVER}/pazza/post/${pid}`);
    return data.deletedCount === 1;
}

export async function editPost(pid: string, post: any) {
    await axiosWithCredentials.put(`${HTTP_SERVER}/pazza/post/${pid}`, post);
}

export async function viewPost(pid: string) {
    const { data } = await axiosWithCredentials.post(`${HTTP_SERVER}/pazza/post/${pid}/view`);
    return data.addedView;
}

// FOLDERS ---------------------------------------------------------------------------------------------------

export async function getPostFolders(pid: string) {
    const { data } = await axiosWithCredentials.get(`${HTTP_SERVER}/pazza/post/${pid}/folders`);
    return data;
}

export async function addFolder(cid: string, folder: string) {
    const { data } = await axiosWithCredentials.post(`${HTTP_SERVER}/pazza/course/${cid}/folders`, { folder });
    return data;
}

export async function editFolder(editing: any) {
    const { data } = await axiosWithCredentials.put(`${HTTP_SERVER}/pazza/folders/${editing._id}`, editing);
    return data;
}

export async function deleteFolders(course: string, folders: string[]) {
    const { data } = await axiosWithCredentials.delete(`${HTTP_SERVER}/pazza/folders`, { data: { course, folders } });
    return data;
}

// ANSWERS ---------------------------------------------------------------------------------------------------

export async function postAnswer(pid: string, body: string, type: string) {
    const { data } = await axiosWithCredentials.post(`${HTTP_SERVER}/pazza/post/${pid}/answer`, { body, type });
    return data;
}

export async function getPostAnswers(pid: string) {
    const { data } = await axiosWithCredentials.get(`${HTTP_SERVER}/pazza/post/${pid}/answers`);
    return data;
}

export async function editAnswer(aid: string, body: string) {
    const { data } = await axiosWithCredentials.put(`${HTTP_SERVER}/pazza/answer/${aid}`, { body: body });
    return data;
}

export async function deleteAnswer(aid: string) {
    const { status } = await axiosWithCredentials.delete(`${HTTP_SERVER}/pazza/answer/${aid}`);
    return status === 204;
}

// DISCUSSION  -----------------------------------------------------------------------------------------------

export async function getDiscussion(pid: string) {
    const { data } = await axiosWithCredentials.get(`${HTTP_SERVER}/pazza/post/${pid}/discussion`);
    return data;
}

export async function getDiscussionReplies(did: string) {
    const { data } = await axiosWithCredentials.get(`${HTTP_SERVER}/pazza/discussion/${did}/replies`);
    return data;
}

export async function addDiscussion(pid: string, discussion: any) {
    const { data } = await axiosWithCredentials.post(`${HTTP_SERVER}/pazza/post/${pid}/discussion`, { body: discussion });
    return data;
}

export async function postReply(did: string, reply: any) {
    const { data } = await axiosWithCredentials.post(`${HTTP_SERVER}/pazza/discussion/${did}`, reply);
    return data;
}

export async function deleteDiscussion(did: string) {
    const { data } = await axiosWithCredentials.delete(`${HTTP_SERVER}/pazza/discussion/${did}`);
    return data.deletedCount === 1;
}

export async function editDiscussion(did: string, discText: string) {
    const { data } = await axiosWithCredentials.put(`${HTTP_SERVER}/pazza/discussion/${did}`, { body: discText });
    return data;
}

export async function toggleResolved(did: string) {
    const { data } = await axiosWithCredentials.post(`${HTTP_SERVER}/pazza/discussion/${did}/resolved`);
    return data;
}


export async function deleteReply(did: string) {
    await axiosWithCredentials.delete(`${HTTP_SERVER}/pazza/discussion/${did}`);
}

