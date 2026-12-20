import Sidebar from './components/Sidebar';
import NoteList from './components/NoteList';
import {useState,useEffect} from "react";
import { NoteContext } from './context/NoteContext';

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
            <NoteContext.Provider value={{notes,setNotes}}>{/* makes the context available to components inside it. */}
                <Sidebar />
                <h1>NoteFlow</h1>
                <NoteList />
            </NoteContext.Provider> 
        </div>
    );
}

export default App;