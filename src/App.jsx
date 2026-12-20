import Sidebar from './components/Sidebar';
import NoteList from './components/NoteList';
import {useState,useEffect} from "react";

function App() {
        const [notes,setNotes] = useState(()=>{         // Why use () => inside useState? This is called lazy initialization. React runs the function to calculate the initial state rather than calculating it on every render.
            const savedNotes = localStorage.getItem("notes");
            return savedNotes ? JSON.parse(savedNotes) : [];
    });
    useEffect(()=>{
    localStorage.setItem("notes",JSON.stringify(notes));
},[notes]);

    return (
        <div>
            <Sidebar  notes={notes}/>
            <h1>NoteFlow</h1>
            <NoteList notes={notes} setNotes={setNotes}/>
        </div>
    );
}

export default App;