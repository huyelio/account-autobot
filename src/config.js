const CONFIG = {
  url: "https://www.microsoft.com/en/microsoft-365/outlook/email-and-calendar-software-microsoft-outlook?market=af",
  userAgent:
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36",
  headless: false,
  slowMo: 0,
  timeout: 15000,

  // --- PROXY (set server empty to not use proxy) ---
  proxy: {
    server: "http://142.111.48.253:7030", // replace or set to '' to disable
    username: "opbptedb",
    password: "9ndkaanh2ny6",
  },

  // human-like behavior knobs
  humanize: true,
  typeDelayMinMs: 20,
  typeDelayMaxMs: 150,
  enableMouseMove: true,
  enableScroll: true,
  randomWaitBetweenSteps: true,
  waitBetweenStepsMinMs: 250,
  waitBetweenStepsMaxMs: 900,

  // warmup browsing
  warmupUrls: [],
  warmupBrowseMinMs: 30000,
  warmupBrowseMaxMs: 60000,

  // selectors
  SELECTOR_EMAIL_INPUT: 'input[name="New email"]',
  SELECTOR_NEXT_BUTTON_1: 'button[data-testid="primaryButton"]',
  SELECTOR_PASSWORD_INPUT: 'input[type="password"]',
  SELECTOR_NEXT_BUTTON_2: 'button[type="submit"]',
  SELECTOR_NEXT_BUTTON_3: 'button[type="submit"]',
  SELECTOR_NEXT_BUTTON_4: 'button[type="submit"]',
  SELECTOR_ERROR_MESSAGE: ".field-error",

  // data to fill
  emailValue: "auto.testHuyTran",
  passwordValue: "StrongP@ssw0rd!23",
};

module.exports = { CONFIG };
