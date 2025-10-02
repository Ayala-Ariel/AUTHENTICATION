// src/services/booksService.js
import http from './httpService';

// פונקציה שמבצעת GET לכל הספרים מהשרת
export async function getAllBooks() {
  try {
    const books = await http.get('/books');
    return books;
  } catch (error) {
    console.error('שגיאה בקבלת ספרים:', error.message);
    return [];
  }
}
