// server.js
const express = require("express");
const axios = require("axios");

const app = express();
const PORT = process.env.PORT || 3000;

// API 1: Lấy danh sách mã chứng khoán
app.get("/symbols", async (req, res) => {
  try {
    const url =
      "https://finfo-api.vndirect.com.vn/v4/stocks?q=type:stock~status:listed&size=1000";
    const resp = await axios.get(url);
    res.json(resp.data.data);
  } catch (err) {
    console.error("Lỗi /symbols:", err.message);
    res.status(500).json({ error: err.message });
  }
});

// API 2: Lấy giá hiện tại của 1 mã
app.get("/price/:symbol", async (req, res) => {
  try {
    const { symbol } = req.params;
    const url = `https://finfo-api.vndirect.com.vn/v4/stock_prices?q=code:${symbol}&size=1`;
    const resp = await axios.get(url);
    if (!resp.data.data || resp.data.data.length === 0) {
      return res.status(404).json({ error: "Không tìm thấy mã này" });
    }
    res.json(resp.data.data[0]);
  } catch (err) {
    console.error(`Lỗi /price/${req.params.symbol}:`, err.message);
    res.status(500).json({ error: err.message });
  }
});

// API 3: Lấy lịch sử giá 30 ngày gần nhất
app.get("/history/:symbol", async (req, res) => {
  try {
    const { symbol } = req.params;
    const url = `https://finfo-api.vndirect.com.vn/v4/stock_prices?q=code:${symbol}&sort=date:desc&size=30`;
    const resp = await axios.get(url);
    res.json(resp.data.data);
  } catch (err) {
    console.error(`Lỗi /history/${req.params.symbol}:`, err.message);
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Server đang chạy tại cổng ${PORT}`);
});
