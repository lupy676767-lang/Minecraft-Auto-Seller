const express = require('express');
const mineflayer = require('mineflayer');
const { pathfinder, Movements, goals } = require('mineflayer-pathfinder');

const app = express();
app.use(express.json());
app.use(express.static('public'));

let bot = null;
let selling = false;

app.post('/api/connect', (req, res) => {
  const { host, port, username } = req.body;

  try {
    bot = mineflayer.createBot({
      host,
      port: Number(port),
      username,
      version: false
    });

    bot.loadPlugin(pathfinder);

    bot.once('spawn', () => {
      res.json({ message: 'Connected successfully!' });
    });

    bot.on('error', err => console.log(err));
  } catch (e) {
    res.json({ message: e.message });
  }
});

app.post('/api/start', (req, res) => {
  if (!bot || !bot.entity) {
    return res.json({ message: 'Connect first!' });
  }

  const { x, y, z } = req.body;
  const chest = bot.blockAt({
    x: Number(x),
    y: Number(y),
    z: Number(z)
  });

  if (!chest) {
    return res.json({ message: 'Chest not found!' });
  }

  selling = true;
  res.json({ message: 'Auto Sell started!' });

  async function sell() {
    while (selling && bot.entity) {
      try {
        await bot.lookAt(chest.position.offset(0.5, 0.5, 0.5));
        await bot.activateBlock(chest);
        await new Promise(r => setTimeout(r, 1500));
      } catch (e) {
        console.log(e.message);
        await new Promise(r => setTimeout(r, 2000));
      }
    }
  }

  sell();
});

app.post('/api/stop', (req, res) => {
  selling = false;
  res.json({ message: 'Stopped!' });
});

app.listen(process.env.PORT || 3000, '0.0.0.0', () => {
  console.log('Auto Seller running');
});
