const express = require("express");
const cors = require("cors");
const axios = require("axios");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

const EMAIL = "vansh1563.be23@chitkarauniversity.edu.in"; // ⚠️ change karna

// ---------- Utility Functions ----------
const getFibonacci = (n) => {
  let arr = [0, 1];
  for (let i = 2; i < n; i++) {
    arr.push(arr[i - 1] + arr[i - 2]);
  }
  return arr.slice(0, n);
};

const isPrime = (n) => {
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) return false;
  }
  return true;
};

const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
const lcm = (a, b) => (a * b) / gcd(a, b);

// ---------- ROUTES ----------
app.get("/health", (req, res) => {
  res.json({
    is_success: true,
    official_email: EMAIL,
  });
});

app.post("/bfhl", async (req, res) => {
  try {
    const body = req.body;

    if (body.fibonacci !== undefined) {
      if (typeof body.fibonacci !== "number") {
        return res.status(400).json({ is_success: false });
      }
      return res.json({
        is_success: true,
        official_email: EMAIL,
        data: getFibonacci(body.fibonacci),
      });
    }

    if (body.prime !== undefined) {
      if (!Array.isArray(body.prime)) {
        return res.status(400).json({ is_success: false });
      }
      return res.json({
        is_success: true,
        official_email: EMAIL,
        data: body.prime.filter(isPrime),
      });
    }

    if (body.lcm !== undefined) {
      if (!Array.isArray(body.lcm)) {
        return res.status(400).json({ is_success: false });
      }
      let result = body.lcm.reduce((a, b) => lcm(a, b));
      return res.json({
        is_success: true,
        official_email: EMAIL,
        data: result,
      });
    }

    if (body.hcf !== undefined) {
      if (!Array.isArray(body.hcf)) {
        return res.status(400).json({ is_success: false });
      }
      let result = body.hcf.reduce((a, b) => gcd(a, b));
      return res.json({
        is_success: true,
        official_email: EMAIL,
        data: result,
      });
    }

    if (body.AI !== undefined) {
  if (typeof body.AI !== "string") {
    return res.status(400).json({ is_success: false });
  }

  const answer = body.AI.trim().split(" ")[0];

  return res.json({
    is_success: true,
    official_email: EMAIL,
    data: answer,
  });
}
    res.status(400).json({ is_success: false });
  } catch (err) {
    res.status(500).json({ is_success: false });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server running on", PORT));
