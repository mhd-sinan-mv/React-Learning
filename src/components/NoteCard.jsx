
function NoteCard(props,onDelete) {
    return (
        <div>
            <h3>{props.note.title}</h3>
            <p>{props.note.content}</p>

            <button onClick={()=>props.onDelete(props.note.id)}> Delete</button>
            <button onClick={()=> props.onEdit(props.note.id)}>Edit</button>
        </div>
    );
}

export default NoteCard;
