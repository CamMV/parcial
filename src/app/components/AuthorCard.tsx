// src/app/components/AuthorCard.tsx

"use client";

import { useState } from "react";
import Image from "next/image";
import AuthorEditForm from "./AuthorEditForm";

interface Author {
    id: number;
    name: string;
    description: string;
    birthDate: string;
    imageUrl: string;
    books?: unknown[];
    prizes?: unknown[];
}

interface Props {
    author: Author;
    onUpdate: (id: number, data: unknown) => Promise<void>;
    onDelete: (id: number) => Promise<void>;
}

export default function AuthorCard({ author, onUpdate, onDelete }: Props) {
    const [isEditing, setIsEditing] = useState(false);

    return (
        <div className="bg-gray-800 p-4 rounded-lg shadow-md text-center">
            <Image
                className="size-50 mb-4 object-cover"
                src={author.imageUrl}
                alt={author.name}
                width={40}
                height={20}
            />
            <h2 className="font-bold text-2xl">{author.name}</h2>
            <p className="text-justify w-60 mx-auto">Description: {author.description}</p>
            <p>Birth Date: {new Date(author.birthDate).toLocaleDateString()}</p>

            <div className="mt-4">
                <button
                    onClick={() => setIsEditing(!isEditing)}
                    className="bg-blue-500 text-white px-4 py-2 rounded-lg"
                >
                    {isEditing ? "Cancel" : "Edit"}
                </button>
                <button
                    onClick={() => onDelete(author.id)}
                    className="bg-red-500 text-white px-4 py-2 rounded-lg ml-2"
                >
                    Delete
                </button>
            </div>

            {isEditing && (
                <AuthorEditForm
                    initialData={{
                        name: author.name,
                        description: author.description,
                        birthDate: author.birthDate.split("T")[0],
                        imageUrl: author.imageUrl
                    }}
                    onSubmit={async (data) => {
                        await onUpdate(author.id, data);
                        setIsEditing(false);
                    }}
                    onCancel={() => setIsEditing(false)}
                />
            )}
        </div>
    )
}