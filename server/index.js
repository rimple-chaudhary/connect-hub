const { createApp } = require("./app");

const PORT = process.env.PORT || 5000;

createApp({ clientOrigin: process.env.CLIENT_ORIGIN }).listen(PORT, () => {
  console.log(`Upload server listening on http://localhost:${PORT}`);
});
