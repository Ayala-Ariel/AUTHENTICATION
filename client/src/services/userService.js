// src/services/userService.js
import http from './httpService';

// פונקציה שמבצעת לוגאין
export async function login(username, password) {
  try {
    const response = await http.post('/login', { username, password });
    const token = response.token;
    if (token) {
      localStorage.setItem('token', token);
      console.log('הטוקן נשמר ב-localStorage:', token);
    }
    return token;
  } catch (error) {
    console.error('שגיאה בלוגאין:', error.message);
    return null;
  }
}
