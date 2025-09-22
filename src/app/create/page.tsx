// src/app/create/page.tsx

"use client";

import { useState } from "react";

export default function CreateAuthor() {
    const [formData, setFormData] = useState({
        name: "",
        description: "",
        birthDate: "",
        imageUrl: ""
    });

    async function handleSubmitForm(event: React.FormEvent) {
        const response = await fetch("http://127.0.0.1:8080/api/authors", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(formData)
        });
        if (!response.ok) throw new Error("Network response was not ok");
        const newAuthor = await response.json();
        console.log("Author created:", newAuthor);
        console.log("Form Data:", formData);
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white">
            <h1 className="text-3xl font-bold mb-6">Create New Author</h1>
            <form onSubmit={handleSubmitForm} className="w-full max-w-md bg-gray-800 p-6 rounded-lg shadow-md">
                <div className="mb-4 flex flex-col">
                    <label className="mb-2 font-bold">Name</label>
                    <input
                        type="text"
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="p-2 bg-gray-700 rounded-lg"
                    />
                    <label className="mb-2 font-bold">Description</label>
                    <input
                        type="text"
                        id="description"
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        className="p-2 bg-gray-700 rounded-lg"
                    />
                    <label className="mb-2 font-bold">Birth Date</label>
                    <input
                        type="date"
                        id="birthDate"
                        value={formData.birthDate}
                        onChange={(e) => setFormData({ ...formData, birthDate: e.target.value })}
                        className="p-2 bg-gray-700 rounded-lg"
                    />
                    <label className="mb-2 font-bold">Image URL</label>
                    <input
                        type="text"
                        id="imageUrl"
                        value={formData.imageUrl}
                        onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                        className="p-2 bg-gray-700 rounded-lg"
                    />
                    <button
                        type="submit"
                        className="mt-4 bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg"
                    >
                        Create Author
                    </button>
                    <a href="/authors" className="mt-4 text-blue-400 underline">
                        Back to Authors
                    </a>
                </div>
            </form>
        </div>
    )
};
