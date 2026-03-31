const https = require('https');

https.get('https://www.aminntattoo.ca/', (res) => {
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  res.on('end', () => {
    const regex = /https:\/\/static\.wixstatic\.com\/media\/[a-zA-Z0-9_~.-]+/g;
    const matches = data.match(regex);
    if (matches) {
      const unique = [...new Set(matches)];
      console.log(unique.join('\n'));
    } else {
      console.log('No matches found.');
    }
  });
}).on('error', (err) => {
  console.log('Error: ' + err.message);
});
