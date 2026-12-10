const mineflayer = require('mineflayer');

let bot;
let selling = false;
let sellTimer;

function connect(config) {
  bot = mineflayer.createBot({
    host: config.host,
    port: Number(config.port),
    username: config.username,
    version: false
  });

  bot.on('spawn', () => {
    console.log('Bot connected!');
  });

  bot.on('error', console.log);
  bot.on('end', () => {
    selling = false;
    clearInterval(sellTimer);
  });
}

function startSelling() {
  if (!bot || !bot.entity) return;

  selling = true;
  sellTimer = setInterval(() => {
    if (selling && bot.entity) {
      // البيع يحتاج تحديد موقع الشيست أولاً
    }
  }, 1000);
}
