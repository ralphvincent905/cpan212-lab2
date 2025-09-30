const express = require('express');
const fs = require('fs').promises;
const app = express();
const PORT = 3000;

// 1. Callback simulation
app.get('/callback', (req, res) => {
  setTimeout(() => {
    try {
      const data = { id: 1, name: 'Ralph' };
      res.json(data);
    } catch (err) {
      res.status(500).send('Callback error');
    }
  }, 1000);
});

// 2. Promise simulation
function fetchDataWithPromise() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({ id: 2, name: 'Ralph' });
    }, 1000);
  });
}

app.get('/promise', async (req, res) => {
  try {
    const data = await fetchDataWithPromise();
    res.json(data);
  } catch (err) {
    res.status(500).send('Promise error');
  }
});

// 3. Async/Await simulation
async function fetchDataAsync() {
  await new Promise(resolve => setTimeout(resolve, 1000));
  return { id: 3, name: 'Ralph' };
}

app.get('/async', async (req, res) => {
  try {
    const data = await fetchDataAsync();
    res.json(data);
  } catch (err) {
    res.status(500).send('Async error');
  }
});

// 4. Read file using fs.promises
app.get('/file', async (req, res) => {
  try {
    const content = await fs.readFile('data.txt', 'utf-8');
    res.send(content);
  } catch (err) {
    res.status(500).send('File read error');
  }
});

// 5. simulateDelay and chain steps
function simulateDelay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

app.get('/chain', async (req, res) => {
  try {
    await simulateDelay(500);
    console.log('Login successful');

    await simulateDelay(500);
    console.log('Data fetched');

    await simulateDelay(500);
    console.log('Rendered');

    res.send('Chain completed: login → fetch → render');
  } catch (err) {
    res.status(500).send('Chain error');
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
