
const urls = [
    'http://localhost:3000/',
    'http://localhost:3000/health',
    'http://localhost:3000/unknown'
];

for (const url of urls) {
    const response = await fetch(url);
    const data = await response.json();

    console.log(`URL: ${url}`);
    console.log(`Status: ${response.status}`);
    console.log('Response:', data);
    console.log('-------------------');
}
