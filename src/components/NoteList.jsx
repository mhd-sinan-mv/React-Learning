import NoteCard from "./NoteCard"; 
// since notecard is imported here , it is the child of this NoteList component , so we can use it here and pass data to it using props

import {useState} from 'react';

function NoteList() {
    const [notes,setNotes] = useState([
        {
            id: 1,
            title: "Note 1",
            content: "This is the content of note 1"
        },
        {
            id: 2,
            title: "Note 2",
            content: "This is the content of note 2"
        },
        {
            id: 3,
            title: "Note 3",
            content: "This is the content of note 3"
        }
    ]);

    const [title,setTitle] = useState("");
    const [content,setContent] = useState("");

    function addNote(){
        const newNote = {
            id: Date.now(),
            title: title,
            content: content
        };
        setNotes([...notes, newNote]);
        setTitle("");// Clear the input fields
        setContent("");// Clear the input fields
    }

    function deleteNote(id){
        const updatedNotes = notes.filter(note => note.id !== id);
        setNotes(updatedNotes);

    }

    return (
        <div>
            <h2>My Notes</h2>

            <h3>Create a note</h3>
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)}></input>
            <br />
            <textarea value={content}  onChange={(e) => setContent(e.target.value)}></textarea>
             <br />
             <button onClick={addNote}>Add Note</button>


            {notes.map(note => (
                <NoteCard key={note.id} note={note} onDelete={deleteNote} /> 
                // here note={note} this is actually what props is calling to get data , key={note.id} is just used to keep records of data and not to be used in props
            ))}
        </div>
    );
}

export default NoteList;