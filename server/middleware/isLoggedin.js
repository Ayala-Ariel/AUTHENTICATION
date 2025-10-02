
const { activeTokens } = require('../data/tokens'); 
function isLoggedin(req, res, next) {
  const authHeader = req.headers['authorization'];

  if (!authHeader) {
    return res.status(401).json({ error: 'לא סופק טוקן' });
  }
  const token = authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'פורמט טוקן לא תקין' });
  }

  if (!activeTokens.includes(token)) {
    return res.status(401).json({ error: 'טוקן לא תקין' });
  }

  next(); 
}

module.exports = isLoggedin;
