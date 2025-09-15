document.addEventListener('DOMContentLoaded', () => {
    const allNotes = {
        'Physics': [
            { id: 1, title: 'Newton\'s Laws of Motion', date: '2024-09-10', summary: 'A brief summary of Newton\'s three laws.', content: '<p>Newton\'s laws of motion are three physical laws that describe the relationship between a body and the forces acting upon it, and its motion in response to those forces. The first law states that an object will remain at rest or in uniform motion unless an external force acts on it. The second law relates force, mass, and acceleration, and the third law states that for every action, there is an equal and opposite reaction.</p><p>These laws form the foundation of classical mechanics.</p>' },
            { id: 2, title: 'Thermodynamics Basics', date: '2024-09-08', summary: 'Introduction to the laws of thermodynamics.', content: '<p>Thermodynamics is a branch of physics that deals with heat, work, and temperature, and their relation to energy, radiation, and the physical properties of matter. The four laws of thermodynamics are fundamental axioms that define physical quantities such as temperature, energy, and entropy that characterize thermodynamic systems.</p>' }
        ],
        'Computer Science': [
            { id: 3, title: 'Data Structures: Arrays', date: '2024-09-12', summary: 'An overview of arrays and their applications.', content: '<p>An array is a collection of items stored at contiguous memory locations. The idea is to store multiple items of the same type together. This makes it easier to calculate the position of each element by simply adding an offset to a base value, i.e., the memory location of the first element of the array.</p>' },
            { id: 4, title: 'Introduction to Algorithms', date: '2024-09-11', summary: 'Basic concepts of algorithms and their efficiency.', content: '<p>An algorithm is a set of instructions, typically used to solve a computational problem. It is a step-by-step procedure, which defines a set of instructions to be executed in a certain order to get the desired output.</p>' }
        ],
        'Chemistry': [
            { id: 5, title: 'The Periodic Table', date: '2024-09-05', summary: 'A guide to the periodic table and its groups.', content: '<p>The periodic table is a tabular display of the chemical elements, which are arranged by atomic number, electron configuration, and recurring chemical properties. The structure of the table shows periodic trends.</p>' }
        ]
    };

    const urlParams = new URLSearchParams(window.location.search);
    const noteId = parseInt(urlParams.get('id'));
    let selectedNote = null;

    // Find the note with the matching ID
    for (const category in allNotes) {
        selectedNote = allNotes[category].find(note => note.id === noteId);
        if (selectedNote) break;
    }

    if (selectedNote) {
        document.getElementById('note-title').textContent = selectedNote.title;
        document.getElementById('note-meta').textContent = `Date: ${selectedNote.date}`;
        document.getElementById('note-content').innerHTML = selectedNote.content;
    } else {
        document.getElementById('note-title').textContent = 'Note not found!';
        document.getElementById('note-content').innerHTML = '<p>The requested note could not be found.</p>';
    }
});