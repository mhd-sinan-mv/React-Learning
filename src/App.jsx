import Sidebar from './components/Sidebar';
import NoteList from './components/NoteList';

function App() {
    return (
        <div>
            <Sidebar />
            <h1>NoteFlow</h1>
            <NoteList />
        </div>
    );
}

export default App;