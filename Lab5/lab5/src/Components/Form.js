import { useState } from "react";

function Form({ addStudent }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    course: ""
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const validate = () => {
    let newErrors = {};

    if (!formData.name) newErrors.name = "Name required";
    if (!formData.email) {
      newErrors.email = "Email required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Invalid email";
    }
    if (!formData.course) newErrors.course = "Course required";

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      addStudent(formData); // send data to App
    }
  };

  return (
    <div>
      <h2>Student Form</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          onChange={handleChange}
        />
        <p style={{ color: "red" }}>{errors.name}</p>

        <input
          type="text"
          name="email"
          placeholder="Email"
          onChange={handleChange}
        />
        <p style={{ color: "red" }}>{errors.email}</p>

        <input
          type="text"
          name="course"
          placeholder="Course"
          onChange={handleChange}
        />
        <p style={{ color: "red" }}>{errors.course}</p>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default Form;