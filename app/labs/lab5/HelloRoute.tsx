"use client";
import axios from "axios";
import { useEffect, useState } from "react";


const API_ROUTE = "/api/lab5/hello";

export default function HelloRoute() {

    const [msg, setMsg] = useState({});

    const getMsg = async () => {
        const response = await axios.get(API_ROUTE);
        setMsg(response.data);
    };

    useEffect(() => { getMsg(); }, []);

    return (
        <>
            <h4 className="py-2 text-lg font-bold">GET {API_ROUTE} (Next.js Route Handler)</h4>
            <pre>
                {JSON.stringify(msg)}
            </pre>
        </>
    );
};