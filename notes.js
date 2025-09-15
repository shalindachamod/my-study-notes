document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const categoryName = urlParams.get('category');
    const notesContainer = document.getElementById('notes-container');
    const notesTitle = document.getElementById('notes-title');

    async function fetchAndDisplayNotes() {
        try {
            const response = await fetch('http://127.0.0.1:5000/api/notes');
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            const allNotes = await response.json();

            if (categoryName) {
                notesTitle.textContent = `${categoryName} Notes`;
                const notes = allNotes.filter(note => note.category === categoryName);
                if (notes.length > 0) {
                    notes.forEach(note => {
                        const noteCard = document.createElement('a');
                        noteCard.href = `note.html?id=${note.id}`;
                        noteCard.classList.add('note-card');
                        noteCard.innerHTML = `
                            <h3>${note.title}</h3>
                            <p>Date: ${note.date}</p>
                            <p>${note.summary}</p>
                        `;
                        notesContainer.appendChild(noteCard);
                    });
                } else {
                    notesContainer.innerHTML = '<p>No notes found for this category.</p>';
                }
            } else {
                notesTitle.textContent = 'All Notes';
                allNotes.forEach(note => {
                    const noteCard = document.createElement('a');
                    noteCard.href = `note.html?id=${note.id}`;
                    noteCard.classList.add('note-card');
                    noteCard.innerHTML = `
                        <h3>${note.title}</h3>
                        <p>Date: ${note.date}</p>
                        <p>${note.summary}</p>
                    `;
                    notesContainer.appendChild(noteCard);
                });
            }

        } catch (error) {
            console.error('Error fetching notes:', error);
            notesTitle.textContent = 'Error Loading Notes';
            notesContainer.innerHTML = '<p>Could not load notes from the server. Please make sure the Python server is running.</p>';
        }
    }
    fetchAndDisplayNotes();
});