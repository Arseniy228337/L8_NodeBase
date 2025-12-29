const axios = require('axios');

async function loadUsers() {
  let result = { data: [], isLoading: true, error: null };
  try {
    const res = await axios.get('https://jsonplaceholder.typicode.com/users');
    result.data = res.data;
    result.isLoading = false;
  } catch (err) {
    result.error = err;
    result.isLoading = false;
  }
  return result;
}

module.exports = { loadUsers };
