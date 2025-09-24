// src/app/create/page.tsx

"use client";

import { useState } from "react";

export default function CreateAuthor() {
    const [formData, setFormData] = useState({
        name: "",
        description: "",
        birthDate: "",
        imageUrl: "",
        // Libro
        bookTitle: "",
        bookDescription: "",
        bookPublishingDate: "",
        bookImageUrl:"",
        // Premio
        prizeName: "",
        prizeDescription: "",
    });

    async function handleSubmitForm(event: React.FormEvent) {
        try{
            const responseAuthor = await fetch("http://127.0.0.1:8080/api/authors", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name: formData.name,
                    description: formData.description,
                    birthDate: formData.birthDate,
                    imageUrl: formData.imageUrl,
                })
            });
            if (!responseAuthor.ok) throw new Error("Network response was not ok");
            const newAuthor = await responseAuthor.json();
            console.log("Author created:", newAuthor);
            console.log("Form Data:", formData);

            const responseBook = await fetch(`http://127.0.0.1:8080/api/books`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    title: formData.bookTitle,
                    description: formData.bookDescription,
                    publishingDate: formData.bookPublishingDate,
                    imageUrl: formData.bookImageUrl,
                }),
            });
            if (!responseBook.ok) throw new Error("Network response was not ok");
            const newBook = await responseBook.json();
            console.log("Book created:", newBook);

            // Asociar el libro al autor
            await fetch(`http://127.0.0.1:8080/api/authors/${newAuthor.id}/books/${newBook.id}`, {
                method: "POST"
            });

            const responsePrize = await fetch(`http://127.0.0.1:8080/api/prizes`, {
                method: "POST",
                headers: {
                    "content-Type": "application/json"
                },
                body: JSON.stringify({
                    name: formData.prizeName,
                    description: formData.prizeDescription,
                }),
            });
            if (!responsePrize.ok) throw new Error("Network response was not ok");
            const newPrize = await responsePrize.json();
            console.log("Prize created:", newPrize);

            // Asociar el premio al autor
            await fetch(`http://127.0.0.1:8080/api/prizes/${newPrize.id}/authors/${newAuthor.id}`, {
                method: "POST"
            });
        } catch (error) {
            console.error("Error creating author, book, or prize:", error);
        }
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white">
            <h1 className="text-3xl font-bold mb-6">Create New Author with Book and Prize</h1>
            <form onSubmit={handleSubmitForm} className="w-full max-w-md bg-gray-800 p-6 rounded-lg shadow-md">
                <h2 className="text-2xl font-bold mb-4">Author Information</h2>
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
                </div>
                <h2 className="text-2xl font-bold mb-4">Book Information</h2>
                <div className="mb-4 flex flex-col">
                    <label className="mb-2 font-bold">Title</label>
                    <input
                        type="text"
                        id="bookTitle"
                        value={formData.bookTitle}
                        onChange={(e) => setFormData({ ...formData, bookTitle: e.target.value })}
                        className="p-2 bg-gray-700 rounded-lg"
                    />
                    <label className="mb-2 font-bold">Description</label>
                    <input
                        type="text"
                        id="bookDescription"
                        value={formData.bookDescription}
                        onChange={(e) => setFormData({ ...formData, bookDescription: e.target.value })}
                        className="p-2 bg-gray-700 rounded-lg"
                    />
                </div>
                <h2 className="text-2xl font-bold mb-4">Prize Information</h2>
                <div className="mb-4 flex flex-col">
                    <label className="mb-2 font-bold">Name</label>
                    <input
                        type="text"
                        id="prizeName"
                        value={formData.prizeName}
                        onChange={(e) => setFormData({ ...formData, prizeName: e.target.value })}
                        className="p-2 bg-gray-700 rounded-lg"
                    />
                    <label className="mb-2 font-bold">Description</label>
                    <input
                        type="text"
                        id="prizeDescription"
                        value={formData.prizeDescription}
                        onChange={(e) => setFormData({ ...formData, prizeDescription: e.target.value })}
                        className="p-2 bg-gray-700 rounded-lg"
                    />
                </div>
                <button
                    type="submit"
                    className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg"
                >
                    Create Author, Book, and Prize
                </button>
                <a href="/authors" className="mt-4 text-blue-400 underline">
                        Back to Authors
                </a>
                
            </form>
        </div>
    )
};