"use client"
import { useState } from "react";

export default function QueryParameters() {
    const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
    const [a, setA] = useState("34");
    const [b, setB] = useState("23");
    return (
        <>
            <h4 className="text-lg font-bold">Query Parameters</h4>
            <input type="number"
                className="mx-2 border rounded border-gray-300"
                value={a}
                onChange={(e) => setA(e.target.value)} 
            />
            <input type="number"
                className="mx-2 border rounded border-gray-300"
                value={b}
                onChange={(e) => setB(e.target.value)} 
            />
            <div className="flex flex-row gap-2">
                <a id="wd-query-parameter-add"
                    href={`${HTTP_SERVER}/lab5/calculator?a=${a}&b=${b}&operation=add`}>
                    <button type="button" className="p-2 color-white rounded-sm bg-blue-600">
                        Add {a} + {b}
                    </button>
                </a>
                <a id="wd-query-parameter-subtract"
                    href={`${HTTP_SERVER}/lab5/calculator?a=${a}&b=${b}&operation=subtract`}>
                    <button type="button" className="p-2 color-white rounded-sm bg-red-600">
                        Subtract {a} - {b}
                    </button>
                </a>
                <a id="wd-query-parameter-multiply"
                    href={`${HTTP_SERVER}/lab5/calculator?a=${a}&b=${b}&operation=multiply`}>
                    <button type="button" className="p-2 color-white rounded-sm bg-green-600">
                        Multiply {a} * {b}
                    </button>
                </a>
                <a id="wd-query-parameter-divide"
                    href={`${HTTP_SERVER}/lab5/calculator?a=${a}&b=${b}&operation=divide`}>
                    <button type="button" className="p-2 color-white rounded-sm bg-orange-600">
                        Divide {a} / {b}
                    </button>
                </a>
            </div>
        </>
    );
};