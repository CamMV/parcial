// src/app/books/page.tsx

"use client";

import { useEffect, useState } from "react";

interface Book {
    id: number;
    title: string;
    description: string;
    publishingDate: string;
    imageUrl: string;
}

export default function BooksPage() {
    const [books, setBooks] = useState<Book[]>([]);

    useEffect(() => {
        fetch("http://127.0.0.1:8080/api/books")
            .then((response) => {
                if (!response.ok) throw new Error("Network response was not ok");
                return response.json()
            }, )
            .then(setBooks)
            .catch((error) => console.error("Error fetching books:", error));
    }, []);

    return (
        <div className="p-4 bg-gray-900 min-h-screen text-white">
            <h1 className="text-3xl font-bold mb-6 text-center">Books</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {books.map((book) => (
                    <div key={book.id} className="bg-gray-800 p-4 rounded-lg">
                        <img src={book.imageUrl} alt={book.title} className="w-full h-48 object-cover mb-4 rounded" />
                        <h2 className="text-xl font-semibold">{book.title}</h2>
                        <p className="text-gray-400">{book.description}</p>
                        <p className="text-gray-500">{book.publishingDate}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}