const { sortStrings } = require('./sort');
const { loadUsers } = require('./fetch');
const fs = require('./fs');

(async () => {
  const users = await loadUsers();
  const names = users.data.map(u => u.name);
  const emails = users.data.map(u => u.email);

  fs.createDir('users');
  fs.writeFile('users/names.txt', sortStrings(names).join('\n'));
  fs.writeFile('users/emails.txt', emails.join('\n'));
})();
