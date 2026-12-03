import axios from "axios";
const LAB6_API = `${process.env.NEXT_PUBLIC_HTTP_SERVER}/labs/lab6`;
const TODOS_API = `${LAB6_API}/todos`;

export const getConnection = async () => {
    const { data } = await axios.get(`${LAB6_API}/status`);
    return data;
}

export const getAllTodos =  async () => {
    const { data } = await axios.get(TODOS_API);
    return data;
};

export const getCompleteTodos = async () => {
    const { data } = await axios.get(`${TODOS_API}?completed=true`);
    return data;
};

export const createTodo = async (title: string) => {
    const { data } = await axios.post(TODOS_API, {title: title});
    return data;
};


export const findTodoById = async (id: number) => {
    const { data } = await axios.get(`${TODOS_API}/${id}`);
    return data;
};

export const updateTodo = async (todo: {_id: number, title: string, completed: boolean}) => {
    const { data } = await axios.put(TODOS_API, todo);
    return data;
};


export const deleteTodo = async (id: number) => {
    const { status } = await axios.delete(`${TODOS_API}/${id}`);
    if (status === 204) {
        return true;
    }
    return false;
};