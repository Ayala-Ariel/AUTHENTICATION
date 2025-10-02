const express = require('express');
const app = express();
const cors = require('cors')
const PORT = 3000;
const isLoggedin = require('./middleware/isLoggedin');
app.use(express.json());

const books = [
    { id: 1, title: 'הארי פוטר', author: 'ג׳יי קיי רולינג' },
    { id: 2, title: 'פרויקט רוזי', author: 'גראהם סימסיון' },
];


const users = [
    { username: 'admin', password: '1234' },
];


// ייבוא פונקציית יצירת טוקן
const { generateToken } = require('./utils/tokenUtil');


app.use(cors())
app.get('/', (req, res) => {
    res.send('שלום! השרת באוויר 🎉');
});


app.post('/login', (req, res) => {
    const { username, password } = req.body;
    const user = users.find(u => u.username === username);
    if (!user || user.password !== password) {
        return res.status(401).json({ error: 'שם משתמש או סיסמא שגויים' });
    }
    const token = generateToken();
        const { activeTokens } = require('./data/tokens');
        activeTokens.push(token);
        return res.json({ token });
});

app.delete('/logout', (req, res) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!authHeader || !token) {
        return res.status(401).json({ error: 'לא סופק טוקן' });
    }

    const index = activeTokens.indexOf(token);

    if (index > -1) {
        activeTokens.splice(index, 1);
        return res.json({ message: 'התנתקת בהצלחה' });
    } else {
        return res.status(400).json({ error: 'טוקן לא נמצא' });
    }
});

app.get('/books', isLoggedin, (req, res) => {
  res.json(books);
});


app.listen(PORT, () => {
    console.log(`✅ השרת רץ על http://localhost:${PORT}`);
});

