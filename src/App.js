import React, { useState } from 'react';
import './App.css';
import BookList from './BookList';

function App() {
  const [books] = useState([
    { id: 1, title: 'The Lord of the Rings', author: 'J.R.R. Tolkien' },
    { id: 2, title: 'The Hobbit', author: 'J.R.R. Tolkien' },
    { id: 3, title: 'The Silmarillion', author: 'J.R.R. Tolkien' },
  ]);
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
  };

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="App">
      <header className="App-header">
        <h1>Book List</h1>
        <input
          type="text"
          placeholder="Search for a book..."
          value={searchTerm}
          onChange={handleSearch}
        />
      </header>
      <BookList books={filteredBooks} />
    </div>
  );
}

export default App;
