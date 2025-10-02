// create_account_demo.js
const { chromium } = require("playwright");
const axios = require("axios");

(async () => {
  // 1) Start browser (headful to watch)
  const browser = await chromium.launch({ headless: false });
  const ctx = await browser.newContext();
  const page = await ctx.newPage();

  // 2) Open local form
  await page.goto("http://localhost:8080/local_form.html");

  // 3) Fill email & password
  const email = `testuser${Date.now()}@example.com`;
  await page.fill("#email", email);
  await page.fill("#password", "P@ssw0rd123");

  // 4) Call mock SMS API to request a phone number
  console.log("Requesting mock phone number...");
  const smsResp = await axios.post("http://localhost:3001/request_number", {});
  const allocationId = smsResp.data.id;
  const phone = smsResp.data.phone;
  console.log("Got phone:", phone);

  // 5) Fill phone & click send OTP
  await page.fill("#phone", phone);
  await page.click("#send-otp");

  // 6) Poll mock SMS server for OTP
  let otp = null;
  const deadline = Date.now() + 20000; // timeout 20s
  while (!otp && Date.now() < deadline) {
    await new Promise((r) => setTimeout(r, 1000));
    try {
      const poll = await axios.get(
        `http://localhost:3001/poll/${allocationId}`
      );
      if (poll.data.messages && poll.data.messages.length) {
        const txt = poll.data.messages[0].text;
        const m = txt.match(/(\d{5,6})/);
        if (m) otp = m[1];
      }
    } catch (e) {
      // ignore transient errors
    }
  }

  if (!otp) {
    console.error("OTP not received (timeout). Releasing number.");
    await axios.post(`http://localhost:3001/release/${allocationId}`);
    await browser.close();
    return;
  }

  console.log("OTP received:", otp);

  // 7) Fill OTP and click verify
  await page.fill("#otp", otp);
  await page.click("#verify");

  // 8) Wait for success element, screenshot and save result
  await page.waitForSelector("#success", { timeout: 5000 });
  await page.screenshot({ path: "result.png" });
  console.log("Demo finished. Screenshot saved to result.png");

  // 9) Cleanup release phone
  await axios.post(`http://localhost:3001/release/${allocationId}`);

  await browser.close();
})();
