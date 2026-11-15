"use client";
import axios, { AxiosError } from "axios";
import { useState } from "react";

export default function CalculatorNextWebApiClient() {

    const [a, setA] = useState(0);
    const [b, setB] = useState(0);
    const [op, setOp] = useState("add");
    const[result, setResult] = useState({});

    const getResult = async () => {
        try {
            const response = await axios.get(`/api/lab5/calculator?a=${a}&b=${b}&operation=${op}`);
            setResult(response.data);
        } catch (error: any) {
            setResult(error.response.data);
        }
    };

    return (
        <>
            <h4 className="py-2 text-lg font-bold">Calculator (Next.js Web API)</h4>
            <label className="block py-1">
                A:
                <input
                    type="number"
                    className="mx-2 ps-1 border rounded border-gray-300"
                    value={a}
                    onChange={(e) => setA(e.target.valueAsNumber)} />
            </label>
            <label className="block py-1">
                B:
                <input
                    type="number"
                    className="mx-2 ps-1 border rounded border-gray-300"
                    value={b}
                    onChange={(e) => setB(e.target.valueAsNumber)} />
            </label>
            <label className="block py-1">
                Operation:
                <select
                    className="bg-gray-300 px-3 py-1 mx-2 rounded"
                    onChange={(e) => setOp(e.target.value)}>
                    <option value={"add"}>+</option>
                    <option value={"subtract"}>-</option>
                    <option value={"multiply"}>*</option>
                    <option value={"divide"}>/</option>
                </select>
            </label>
            <button
                type="button"
                className="px-3 py-2 my-2 bg-blue-600 text-white rounded"
                onClick={() => {getResult();}}>
                Calculate
            </button>
            <pre>
                {JSON.stringify(result, null, 2)}
            </pre>
        </>
    )
};