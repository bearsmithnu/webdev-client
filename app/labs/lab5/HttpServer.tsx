"use client";
import { useState, useEffect } from "react";
import * as client from "./client";

export default function HttpServer() {
    const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
    const [welcomeOnClick, setWelcomeOnClick] = useState("");
    const fetchWelcomeOnClick = async () => {
        const response = await client.fetchWelcomeMessage();
        setWelcomeOnClick(response);
    };
    const [welcomeOnLoad, setWelcomeOnLoad] = useState("");
    const fetchWelcomeOnLoad = async () => {
        const welcome = await client.fetchWelcomeMessage();
        setWelcomeOnLoad(welcome);
    };
    useEffect(() => {
        fetchWelcomeOnLoad();
    }, []);

    return (
        <>
            <button type="button"
                className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
                onClick={fetchWelcomeOnClick}>
                Fetch Welcome
            </button>
            <p>Response from server: <b>{welcomeOnClick}</b></p>

            <p>Requesting on load: <b>{welcomeOnLoad}</b></p>
        </>
    );
}