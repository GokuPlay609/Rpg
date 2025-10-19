import express from 'express';
import cors from 'cors';
import http from 'http';
import './db/db';
import { User } from './models/User';
import { Player } from './models/Player';
import { Stat } from './models/Stat';
import { hashPassword, comparePassword, generateToken } from './auth';
import { createWebSocketServer } from './websocket';

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

app.post('/api/register', async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required' });
  }

  try {
    const existingUser = await User.query().findOne({ username });
    if (existingUser) {
      return res.status(409).json({ message: 'Username already exists' });
    }

    const password_hash = await hashPassword(password);

    const newUser = await User.transaction(async (trx) => {
      const user = await User.query(trx).insert({ username, password_hash });
      const player = await user.$relatedQuery('player', trx).insert({});

      const allStats = await Stat.query(trx);
      for (const stat of allStats) {
        await player.$relatedQuery('stats', trx).insert({
          stat_id: stat.id,
          value: 10
        });
      }

      return user;
    });

    const token = generateToken(newUser);
    res.status(201).json({ token });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error registering user' });
  }
});

app.post('/api/login', async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required' });
  }

  try {
    const user = await User.query().findOne({ username });
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const isPasswordValid = await comparePassword(password, user.password_hash);
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = generateToken(user);
    res.json({ token });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error logging in' });
  }
});


app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello from the backend!' });
});

const server = http.createServer(app);

createWebSocketServer(server);

server.listen(port, () => {
  console.log(`Server is listening on port ${port}`);
});