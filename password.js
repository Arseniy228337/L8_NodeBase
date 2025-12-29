const bcrypt = require('bcrypt');

const passwords = Array.from({length: 13}, (_, i) => `pass${i+1}`);
passwords.forEach(async (pwd) => {
  const start = Date.now();
  const hash = await bcrypt.hash(pwd, 10);
  const end = Date.now();
  console.log(`Пароль: ${pwd}, время: ${end - start}ms`);
});
