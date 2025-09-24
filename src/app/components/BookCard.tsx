// src/app/components/BookCard.tsx

"use client";

import { useState } from "react";
import Image from "next/image";
import AuthorEditForm from "./AuthorEditForm";

interface Book {
    id: number;
    title: string;
    description: string;
    publicationDate: string;
    imageUrl: string;
    authors?: unknown[];
    reviews?: unknown[];
}

interface Props {
    book: Book;
    onUpdate: (id: number, data: unknown) => Promise<void>;
    onDelete: (id: number) => Promise<void>;
}

export default function BookCard({ book, onUpdate, onDelete }: Props) {
    const [isEditing, setIsEditing] = useState(false);

    return (
        <div className="bg-gray-800 p-4 rounded-lg shadow-md text-center">
            <Image
                className="size-50 mb-4 object-cover"
                src={book.imageUrl}
                alt={book.title}
                width={40}
                height={20}
            />
            <h2 className="font-bold text-2xl">{book.title}</h2>
            <p className="text-justify w-60 mx-auto">Description: {book.description}</p>
            <p>Publication Date: {new Date(book.publicationDate).toLocaleDateString()}</p>
            <div className="mt-4">
                <button
                    onClick={() => setIsEditing(!isEditing)}
                    className="bg-blue-500 text-white px-4 py-2 rounded-lg"
                >
                    {isEditing ? "Cancel" : "Edit"}
                </button>
                <button
                    onClick={() => onDelete(book.id)}
                    className="bg-red-500 text-white px-4 py-2 rounded-lg ml-2"
                >
                    Delete
                </button>
            </div>

            {isEditing && (
                <AuthorEditForm
                    initialData={{
                        name: book.title,
                        description: book.description,
                        birthDate: book.publicationDate.split("T")[0],
                        imageUrl: book.imageUrl
                    }}
                    onSubmit={async (data) => {
                        await onUpdate(book.id, data);
                        setIsEditing(false);
                    }}
                    onCancel={() => setIsEditing(false)}
                />
            )}
        </div>
    )
}