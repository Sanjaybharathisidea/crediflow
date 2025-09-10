const express = require('express');
const fs = require('fs');
const path = require('path');
const bodyParser = require('body-parser');
const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public')); // for CSS, JS, images

// Serve Pages
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'index.html')));
app.get('/signup', (req, res) => res.sendFile(path.join(__dirname, 'signup.html')));
app.get('/login', (req, res) => res.sendFile(path.join(__dirname, 'login.html')));
app.get('/templates.html', (req, res) => res.sendFile(path.join(__dirname, 'templates.html')));

// Handle Signup
app.post('/signup', (req, res) => {
  const { username, email, password } = req.body;
  let users = JSON.parse(fs.readFileSync('users.json'));
  
  if(users.find(u => u.email === email)) {
    return res.send('Email already registered. <a href="/login">Login here</a>');
  }

  users.push({ username, email, password });
  fs.writeFileSync('users.json', JSON.stringify(users, null, 2));
  res.send('Signup successful! <a href="/login">Login here</a>');
});

// Handle Login
app.post('/login', (req, res) => {
  const { email, password } = req.body;
  let users = JSON.parse(fs.readFileSync('users.json'));
  
  const user = users.find(u => u.email === email && u.password === password);
  if(user) {
    res.redirect('/templates.html');  // Redirect logged-in user to templates
  } else {
    res.send('Invalid email or password. <a href="/login">Try again</a>');
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
