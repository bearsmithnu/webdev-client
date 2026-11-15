"use client"
import { useState } from "react";

export default function PathParameters() {
    const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
    const [a, setA] = useState("34");
    const [b, setB] = useState("23");
    return (
        <>
            <h4 className="text-lg font-bold">Path Parameters</h4>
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
                <a id="wd-path-parameter-add"
                    href={`${HTTP_SERVER}/lab5/add/${a}/${b}`}>
                    <button type="button" className="p-2 color-white rounded-sm bg-blue-600">
                        Add {a} + {b}
                    </button>
                </a>
                <a id="wd-path-parameter-subtract"
                    href={`${HTTP_SERVER}/lab5/subtract/${a}/${b}`}>
                    <button type="button" className="p-2 color-white rounded-sm bg-red-600">
                        Subtract {a} - {b}
                    </button>
                </a>
                <a id="wd-path-parameter-multiply"
                    href={`${HTTP_SERVER}/lab5/multiply/${a}/${b}`}>
                    <button type="button" className="p-2 color-white rounded-sm bg-green-600">
                        Multiply {a} * {b}
                    </button>
                </a>
                <a id="wd-path-parameter-divide"
                    href={`${HTTP_SERVER}/lab5/divide/${a}/${b}`}>
                    <button type="button" className="p-2 color-white rounded-sm bg-orange-600">
                        Divide {a} / {b}
                    </button>
                </a>
            </div>
        </>
    );
};