// src/app/components/AuthorEditForm.tsx

"use client";

import {  useState } from "react";

interface Props {
    initialData: {
        name: string;
        description: string;
        birthDate: string;
        imageUrl: string;
    };
    onSubmit: (data: unknown) => Promise<void>;
    onCancel: () => void;
}

export default function AuthorEditForm({ initialData, onSubmit, onCancel }: Props) {
    const [formData, setFormData] = useState(initialData);

    function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
        setFormData({
            ...formData,
            [event.target.name]: event.target.value,
        });
    }

    async function handleSubmit(event: React.FormEvent) {
        event.preventDefault();
        const payload = {
            ...formData,
            birthDate: formData.birthDate.split("T")[0]
        };
            await onSubmit(payload);
        }

    return (
        <form onSubmit={handleSubmit} className="mt-2 flex flex-col">
            <label className="font-bold mb-2">Name </label>
            <input 
            name="name" 
            className="bg-white rounded-xl text-black px-2" 
            value={formData.name} 
            onChange={handleChange} />

            <label className="font-bold mb-2">Description</label>
            <input 
            name="description" 
            className="bg-white rounded-xl text-black px-2" 
            value={formData.description} 
            onChange={handleChange} />

            <label className="font-bold mb-2">Birth Date</label>
            <input 
            name="birthDate" 
            type="date" 
            className="bg-white rounded-xl text-black px-2" 
            value={formData.birthDate} 
            onChange={handleChange} />

            <label className="font-bold mb-2">Image</label>
            <input 
            name="imageUrl" 
            className="bg-white rounded-xl text-black px-2" 
            value={formData.imageUrl} 
            onChange={handleChange} />

            <div className="flex justify-end mt-4">
                <button type="button" className="bg-gray-300 rounded-xl px-4 py-2 mr-2" onClick={onCancel}>
                    Cancel
                </button>
                <button type="submit" className="bg-blue-500 rounded-xl px-4 py-2 text-white">
                    Save
                </button>
            </div>
        </form>
    )
}