"use client";
import { useState } from "react";
import * as client from "./client";

export default function Connection() {

    const [message, setMessage] = useState<Object | null>(null);
    const getConnection = async () => {
        const status = await client.getConnection();
        setMessage(status);
    }

    return (
        <>
            <h4 className="text-lg font-bold">MongoDB Connection</h4>
            <button className="bg-blue-600 p-2 rounded-sm text-white block"
            onClick={() => getConnection()}>
                Read connection status
            </button>
            {JSON.stringify(message)}
        </>
    )
}