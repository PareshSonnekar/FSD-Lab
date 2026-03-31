function List({ students }) {
  return (
    <div>
      {students.length === 0 ? (
        <p>No students added yet</p>
      ) : (
        <ul>
          {students.map((s, index) => (
            <li key={index}>
              {s.name} | {s.email} | {s.course}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default List;