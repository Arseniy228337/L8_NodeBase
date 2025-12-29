const os = require('os');
require('dotenv').config();

function systemInfo() {
  console.log("Платформа:", os.platform());
  console.log("Свободная память:", os.freemem() / 1024 / 1024, "MB");
  console.log("Главная директория:", os.homedir());
  console.log("Имя пользователя:", os.userInfo().username);
  console.log("Сети:", os.networkInterfaces());
}

function checkMemory() {
  return os.freemem() > 4 * 1024 * 1024 * 1024;
}

function accessControl() {
  if (process.env.MODE === "admin") {
    systemInfo();
  } else {
    console.log("Доступ запрещён. MODE=user");
  }
}

module.exports = { systemInfo, checkMemory, accessControl };
