import { useState } from "react";

export default function GenreButtons({ data }) {
  const [showFiction, setShowFiction] = useState(true);
  const [showNonFiction, setShowNonFiction] = useState(true);
  const [showChildren, setShowChildren] = useState(true);

  return (
    <div>
      <button onClick={() => setShowFiction(!showFiction)}>
        {showFiction ? "Hide Fiction" : "Show Fiction"}
      </button>
      <button onClick={() => setShowNonFiction(!showNonFiction)}>
        {showNonFiction ? "Hide Non-Fiction" : "Show Non-Fiction"}
      </button>
      <button onClick={() => setShowChildren(!showChildren)}>
        {showChildren ? "Hide Children" : "Show Children"}
      </button>

      {showFiction && (
        <>
          <h2>Fiction:</h2>
          {data.fiction.map((book, index) => (
            <p key={index}><em>{book.title}</em>, {book.author}, ${book.price}</p>
          ))}
        </>
      )}

      {showNonFiction && (
        <>
          <h2>Non-Fiction:</h2>
          {data["non-fiction"].map((book, index) => (
            <p key={index}><em>{book.title}</em>, {book.author}, ${book.price}</p>
          ))}
        </>
      )}

      {showChildren && (
        <>
          <h2>Children:</h2>
          {data.children.map((book, index) => (
            <p key={index}><em>{book.title}</em>, {book.author}, ${book.price}</p>
          ))}
        </>
      )}
    </div>
  );
}