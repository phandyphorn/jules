import './App.css';
import BookList from './BookList';

function App() {
  const books = [
    { id: 1, title: 'The Lord of the Rings', author: 'J.R.R. Tolkien' },
    { id: 2, title: 'The Hobbit', author: 'J.R.R. Tolkien' },
    { id: 3, title: 'The Silmarillion', author: 'J.R.R. Tolkien' },
  ];

  return (
    <div className="App">
      <header className="App-header">
        <h1>Book List</h1>
      </header>
      <BookList books={books} />
    </div>
  );
}

export default App;
