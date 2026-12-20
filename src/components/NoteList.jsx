import NoteCard from "./NoteCard"; 
// since notecard is imported here , it is the child of this NoteList component , so we can use it here and pass data to it using props

import {useState} from 'react';

import { useEffect } from "react";

function NoteList() {
    const [notes,setNotes] = useState(()=>{         // Why use () => inside useState? This is called lazy initialization. React runs the function to calculate the initial state rather than calculating it on every render.
        const savedNotes = localStorage.getItem("notes");
        return savedNotes ? JSON.parse(savedNotes) : [];
});

    const [title,setTitle] = useState("");
    const [content,setContent] = useState("");
    const [editingId, setEditingId] = useState(null);

    const [searchTerm,setSearchTerm] = useState("");

useEffect(()=>{
    localStorage.setItem("notes",JSON.stringify(notes));
},[notes]);


    function addNote(){
        if(title === "" || content === ""){
            alert("Content is needed");
            return;
        }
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

    function editNote(id){
        const selectedNote = notes.find(note => note.id === id);
        if(selectedNote){
            setEditingId(id);
            setTitle(selectedNote.title);
            setContent(selectedNote.content);
        }
    }

    function updateNote() {
        const updatedNotes = notes.map(note => {
            if (note.id === editingId) {
                return {
                    ...note,
                    title: title,
                    content: content
                };
            }

            return note;
        });

        setNotes(updatedNotes);
        setEditingId(null);
        setTitle("");
        setContent("");
    }

    const filteredNotes = notes.filter(note => note.title.toLowerCase().includes(searchTerm.toLowerCase()) || note.content.toLowerCase().includes(searchTerm.toLowerCase())); 
    // here "includes" checks whether the input text is available in the target text

    return (
        <div>
            <h2>My Notes</h2>

            <input type="text" placeholder="search a note....." value={searchTerm} onChange={(e)=>setSearchTerm(e.target.value)}></input>

            <h3>Create a note</h3>
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)}></input>
            <br />
            <textarea value={content}  onChange={(e) => setContent(e.target.value)}></textarea>
             <br />
             <button onClick={editingId ? updateNote : addNote}>{editingId ? "Save Changes": "Add Note"}</button>
             
             


            {filteredNotes.map(note => (
                <NoteCard key={note.id} note={note} onDelete={deleteNote} onEdit={editNote}/> 
                // here note={note} this is actually what props is calling to get data , key={note.id} is just used to keep records of data and not to be used in props
            ))}
        </div>
        
    );
}

export default NoteList;