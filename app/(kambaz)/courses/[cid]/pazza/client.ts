import { axiosWithCredentials } from "../../../account/client";
const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;

export type Folder = {
    _id: string,
    selected: boolean,
    title: string
}

export async function getCourseOverview(cid: string) {
    const { data } = await axiosWithCredentials.get(`${HTTP_SERVER}/pazza/course/${cid}/overview`);
    return data;
}

export async function getCourseFolders(cid: string) {
    const { data } = await axiosWithCredentials.get(`${HTTP_SERVER}/pazza/course/${cid}/folders`);
    return data;
};

export async function getPosts(ctxt: { cid: string, folder: string | null }) {
    let path = ctxt.folder ? `${HTTP_SERVER}/pazza/course/${ctxt.cid}/folder/${ctxt.folder}` : `${HTTP_SERVER}/pazza/course/${ctxt.cid}`;
    const { data } = await axiosWithCredentials.get(path);
    return data;
}

export async function getPostComments(pid: string) {
    return [];
}

export async function getCourseInstructors(cid: string) {
    const { data } = await axiosWithCredentials.get(`${HTTP_SERVER}/pazza/course/${cid}/instructors`);
    return data;
}


export async function getPostById(pid: string) {
    const { data } = await axiosWithCredentials.get(`${HTTP_SERVER}/pazza/post/${pid}`);
    return data;
}

export async function getPostFolders(pid: string) {
    const { data } = await axiosWithCredentials.get(`${HTTP_SERVER}/pazza/post/${pid}/folders`);
    return data;
}


export async function createPost(cid: string, post: { course: string, title: string, body: string, user: string, visibleTo: string[], folder: string[] }) {
    const { data } = await axiosWithCredentials.post(`${HTTP_SERVER}/pazza/course/${cid}/new`, post);
    return data;
}

// TODO ---------------------------------


export async function getPostAnswers(pid: string) {
    return {
        student: { lastUser: "234", answer: "wrong", posted: "2026-12-03T15:06:57" },
        instructor: { lastUser: "345", answer: "come to lecture bro", posted: "2026-12-03T15:06:59" }
    };
}

export async function getFollowUps(pid: string) {
    return;
}

export async function viewPost(pid: string) {
    axiosWithCredentials.post(`${HTTP_SERVER}/pazza/post/${pid}/view`);
}