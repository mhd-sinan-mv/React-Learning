import { useContext } from "react"
import { NoteContext } from "../context/NoteContext"

function Sidebar(){

    const {notes} = useContext(NoteContext); 

    return (
        <div>
            <h2>NoteFlow</h2>
            <ul>
                <li>All notes {notes.length}</li>
                <li>Favourites</li>
                <li>Recently deleted</li>
            </ul>
        </div>
    )
}

export default Sidebar