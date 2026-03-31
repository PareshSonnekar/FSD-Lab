import { useState } from "react";
import Student from "./Components/Student";
import Form from "./Components/Form";

function App() {
  const [showForm, setShowForm] = useState(false);
  const [students, setStudents] = useState([]);

  const addStudent = (data) => {
    setStudents([...students, data]);
    setShowForm(false); // go back to home
  };

  return (
    <div>
      {showForm ? (
        <Form addStudent={addStudent} />
      ) : (
        <Student students={students} goToForm={() => setShowForm(true)} />
      )}
    </div>
  );
}

export default App;