import List from "./List";

function Student({ students, goToForm }) {
  return (
    <div>
      <h1>Student Home</h1>

      <button onClick={goToForm}>Add Student</button>

      <h2>Recent Students</h2>
      <List students={students} />
    </div>
  );
}

export default Student;