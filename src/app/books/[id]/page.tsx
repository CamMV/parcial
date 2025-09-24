// src/app/books/[id]/page.tsx

"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

interface Review {
    id: number;
    content: string;
    rating: number;
}

interface Book {
  id: number;
  title: string;
  description: string;
  publicationDate: string;
  imageUrl: string;
  reviews: Review[];
}

export default function BookDetail() {
  const params = useParams();
  const id = params?.id as string;
  const [book, setBook] = useState<Book | null>(null);

  useEffect(() => {
    fetch(`http://127.0.0.1:8080/api/books/${id}`)
      .then(res => res.json())
      .then(setBook);
  }, [id]);

  if (!book) return <div className="text-white p-8">Cargando...</div>;

  return (
    <div className="p-8 bg-gray-900 text-white min-h-screen">
        <h1>Book Title</h1>
      <img src={book.imageUrl} alt={book.title} className="w-64 mb-4 rounded"/>
      <h1 className="text-3xl font-bold mb-2">{book.title}</h1>
      <p>{book.description}</p>
      <p className="text-gray-400 mt-2">Publicado: {book.publicationDate}</p>

      <h2 className="text-2xl mt-6 font-bold">Reviews</h2>
      <ul className="mt-2 space-y-2">
        {book.reviews?.map(r => (
          <li key={r.id} className="bg-gray-800 p-2 rounded">
            ⭐ {r.rating} - {r.content}
          </li>
        ))}
      </ul>

      <ReviewForm bookId={book.id} onNewReview={() => {
        fetch(`http://127.0.0.1:8080/api/books/${id}`)
          .then(res => res.json())
          .then(setBook);
      }}/>
    </div>
  );
}

function ReviewForm({ bookId, onNewReview }: { bookId: number, onNewReview: () => void }) {
  const [content, setContent] = useState("");
  const [rating, setRating] = useState(5);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await fetch(`http://127.0.0.1:8080/api/books/${bookId}/reviews`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content, rating }),
    });
    setContent("");
    setRating(5);
    onNewReview();
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-2">
      <h3 className="font-bold">Agregar Review</h3>
      <textarea
        className="w-full p-2 bg-gray-700 rounded"
        value={content}
        onChange={e => setContent(e.target.value)}
        placeholder="Escribe tu review..."
      />
      <input
        type="number"
        min="1" max="5"
        value={rating}
        onChange={e => setRating(Number(e.target.value))}
        className="p-2 bg-gray-700 rounded w-20"
      />
      <button className="bg-blue-600 hover:bg-blue-700 p-2 rounded">Enviar</button>
    </form>
  );
}
