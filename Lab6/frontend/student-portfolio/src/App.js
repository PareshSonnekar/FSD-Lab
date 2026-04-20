import './App.css';
import AddStudent from './components/AddStudent';
import ViewStudents from './components/ViewStudents';

function App() {
    return (
        <div className="app-container">
            <h1 className="title">Student Portfolio</h1>

            <div className="card">
                <AddStudent />
            </div>

            <div className="card">
                <ViewStudents />
            </div>
        </div>
    );
}

export default App;