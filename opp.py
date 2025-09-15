from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
# Enable CORS for all routes to allow our frontend to access the API
CORS(app) 

# This list will act as our temporary database
notes_data = [
    {
        'id': 1,
        'title': 'Newton\'s Laws of Motion',
        'category': 'Physics',
        'date': '2024-09-10',
        'summary': 'A brief summary of Newton\'s three laws.',
        'content': '<p>Newton\'s laws of motion are three physical laws that describe the relationship between a body and the forces acting upon it, and its motion in response to those forces. The first law states that an object will remain at rest or in uniform motion unless an external force acts on it. The second law relates force, mass, and acceleration, and the third law states that for every action, there is an equal and opposite reaction.</p><p>These laws form the foundation of classical mechanics.</p>'
    },
    {
        'id': 2,
        'title': 'Thermodynamics Basics',
        'category': 'Physics',
        'date': '2024-09-08',
        'summary': 'Introduction to the laws of thermodynamics.',
        'content': '<p>Thermodynamics is a branch of physics that deals with heat, work, and temperature, and their relation to energy, radiation, and the physical properties of matter. The four laws of thermodynamics are fundamental axioms that define physical quantities such as temperature, energy, and entropy that characterize thermodynamic systems.</p>'
    },
    {
        'id': 3,
        'title': 'Data Structures: Arrays',
        'category': 'Computer Science',
        'date': '2024-09-12',
        'summary': 'An overview of arrays and their applications.',
        'content': '<p>An array is a collection of items stored at contiguous memory locations. The idea is to store multiple items of the same type together. This makes it easier to calculate the position of each element by simply adding an offset to a base value, i.e., the memory location of the first element of the array.</p>'
    }
]

@app.route('/api/notes', methods=['GET'])
def get_notes():
    # Return all notes as JSON
    return jsonify(notes_data)

@app.route('/api/notes', methods=['POST'])
def add_note():
    # Get JSON data from the request
    note = request.json
    
    if not note or 'title' not in note or 'content' not in note or 'category' not in note:
        return jsonify({'error': 'Missing data'}), 400
    
    # Generate a unique ID for the new note
    new_id = len(notes_data) + 1
    new_note = {
        'id': new_id,
        'title': note['title'],
        'content': note['content'],
        'category': note['category'],
        'date': '2024-09-15' # You can generate this dynamically later
    }
    
    notes_data.append(new_note)
    
    # Return a success message
    return jsonify({'message': 'Note added successfully', 'note_id': new_id}), 201

if __name__ == '__main__':
    app.run(debug=True)