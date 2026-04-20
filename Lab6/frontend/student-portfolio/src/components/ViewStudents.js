import { useEffect, useState } from 'react';
import axios from 'axios';
function ViewStudents() {
    const [students, setStudents] = useState([]);

    useEffect(() => {
        fetchStudents();
    }, []);

    const fetchStudents = async () => {
        const res = await axios.get('http://localhost:5000/student/view');
        setStudents(res.data);
    };

    const deleteStudent = async (id) => {
        await axios.delete(`http://localhost:3000/student/delete/${id}`);
        fetchStudents();
    };

    return (
        <div>
            <h3>Students List</h3>

            {students.map((s) => (
                <div className="student-item" key={s._id}>
                    <strong>{s.name}</strong> <br />
                    {s.email} <br />
                    {s.course}
                    <br />
                    <button 
                        className="delete-btn"
                        onClick={() => deleteStudent(s._id)}
                    >
                        Delete
                    </button>
                </div>
            ))}
        </div>
    );
}

export default ViewStudents;