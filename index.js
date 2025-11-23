// api/index.js
module.exports = (req, res) => {
  res.status(200).json({
    status: "OK",
    message: "Proxy server running. Use /api/groq and /api/mistral."
  });
};
