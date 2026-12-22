const url = 'https://jsonplaceholder.typicode.com/todos';

try {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
    }

    const todos = await response.json();

    console.log('Fetched todos:');
    console.log(JSON.stringify(todos, null, 2));
} catch (error) {
    console.error('Error fetching todos:', error.message);
}
