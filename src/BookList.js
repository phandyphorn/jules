import React from 'react';
import Book from './Book';

const BookList = ({ books }) => {
  if (books.length === 0) {
    return <p>No books found.</p>;
  }

  return (
    <div>
      {books.map((book) => (
        <Book key={book.id} title={book.title} author={book.author} />
      ))}
    </div>
  );
};

export default BookList;
