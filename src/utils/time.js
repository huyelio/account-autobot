function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

async function sleep(ms) {
  await new Promise((resolve) => setTimeout(resolve, ms));
}

module.exports = { randomInt, sleep };
