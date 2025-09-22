// src/app/authors/page.tsx

"use client";

import { useEffect, useState } from "react";
import AuthorCard from "../components/AuthorCard";

interface Author {
    id: number;
    name: string;
    description: string;
    birthDate: string;
    imageUrl: string;
    books?: unknown[];
    prizes?: unknown[];
}

export default function AuthorsPage() {
    const [authors, setAuthors] = useState<Author[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("http://127.0.0.1:8080/api/authors")
            .then((response) =>{
                if (!response.ok) throw new Error("Network response was not ok");
                return response.json()
            })
            .then (setAuthors)
            .catch((error) => console.error("Error fetching authors:", error))
            .finally(() => setLoading(false));
    }, []);

    async function handleUpdate(id: number, data: unknown) {
        const response = await fetch(`http://127.0.0.1:8080/api/authors/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        if (!response.ok) throw new Error("Network response was not ok");
        const updatedAuthor = await response.json();
        setAuthors((prevAuthors) =>
            prevAuthors.map((author) => author.id === id ? updatedAuthor : author)
        );
    }

    async function handleDelete(id: number, author: Author) {
        if (author.books?.length) {
            for (const book of author.books){
                const response = await fetch(`http://127.0.0.1:8080/api/authors/${id}/books/${book.id}`, {
                    method: "DELETE"
                });

                if (!response.ok) throw new Error("Network response was not ok");
            }
        }

        if (author.prizes?.length) {
            for (const prize of author.prizes){
                const response = await fetch(`http://127.0.0.1:8080/api/prizes/${prize.id}/author`, {
                    method: "DELETE"
                });
                if (!response.ok) throw new Error("Network response was not ok");
            }
        }

        const response = await fetch(`http://127.0.0.1:8080/api/authors/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) throw new Error("Network response was not ok");
        setAuthors((prevAuthors) => prevAuthors.filter((author) => author.id !== id));
    }

    if (loading) return <p>Loading authors...</p>;

    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">Authors</h1>
            <div className="flex flex-wrap">
                {authors.map((author) => (
                    <AuthorCard
                        key={author.id}
                        author={author}
                        onUpdate={handleUpdate}
                        onDelete={() => handleDelete(author.id, author)}
                    />
                ))}
            </div>
        </div>
    )
}