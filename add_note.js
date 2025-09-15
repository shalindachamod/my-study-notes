document.addEventListener('DOMContentLoaded', () => {
    const noteForm = document.getElementById('noteForm');
    const message = document.getElementById('message');

    noteForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const noteTitle = document.getElementById('noteTitle').value;
        const noteCategory = document.getElementById('noteCategory').value;
        const noteContent = document.getElementById('noteContent').value;

        try {
            const response = await fetch('http://127.0.0.1:5000/api/notes', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    title: noteTitle,
                    content: noteContent,
                    category: noteCategory
                })
            });

            const result = await response.json();

            if (response.ok) {
                message.textContent = result.message;
                message.style.color = 'green';
                noteForm.reset();
            } else {
                message.textContent = result.error || 'Something went wrong.';
                message.style.color = 'red';
            }
        } catch (error) {
            console.error('Error:', error);
            message.textContent = 'Could not connect to the server.';
            message.style.color = 'red';
        }
    });
});