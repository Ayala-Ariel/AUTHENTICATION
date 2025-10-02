// src/App.js
import React, { useEffect, useState } from 'react';
import { getAllBooks } from './services/booksService';
import { login } from './services/userService';
import http from './services/httpService';

function App() {
  const [books, setBooks] = useState([]);

  // לא נטען ספרים אוטומטית

  return (
    <div className="App" style={{ direction: 'rtl', textAlign: 'center', fontFamily: 'Arial' }}>
      <h1>📚 רשימת ספרים</h1>
      <div style={{ margin: '20px 0' }}>
        <button
          style={{ margin: '0 10px', padding: '10px 20px', borderRadius: '8px', background: '#4caf50', color: 'white', border: 'none', cursor: 'pointer' }}
          onClick={async () => {
            const token = await login('admin', '1234');
            if (token) {
              alert('התחברת בהצלחה! הטוקן נשמר ב-localStorage');
            } else {
              alert('שם משתמש או סיסמא שגויים');
            }
          }}
        >
          התחברות (admin/1234)
        </button>
        <button
          style={{ margin: '0 10px', padding: '10px 20px', borderRadius: '8px', background: '#f44336', color: 'white', border: 'none', cursor: 'pointer' }}
          onClick={async () => {
            const token = localStorage.getItem('token');
            if (!token) {
              alert('לא מחובר');
              return;
            }
            try {
              await http.delete('/logout', {
                headers: { Authorization: `Bearer ${token}` }
              });
              alert('התנתקת בהצלחה');
              setBooks([]);
            } catch (error) {
              alert('שגיאה בהתנתקות');
            }
            localStorage.removeItem('token');
            setBooks([]);
          }}
        >
          התנתקות
        </button>
        <button
          style={{ margin: '0 10px', padding: '10px 20px', borderRadius: '8px', background: '#2196f3', color: 'white', border: 'none', cursor: 'pointer' }}
          onClick={async () => {
            const token = localStorage.getItem('token');
            if (!token) {
              alert('יש להתחבר קודם');
              return;
            }
            try {
              const data = await http.get('/books', {
                headers: { Authorization: `Bearer ${token}` }
              });
              setBooks(data);
            } catch (error) {
              alert('שגיאה בקבלת ספרים או שאין הרשאה');
            }
          }}
        >
          הצג ספרים
        </button>
      </div>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {books.map((book) => (
          <li key={book.id} style={{ margin: '10px 0', fontSize: '18px' }}>
            {book.title} - {book.author}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
