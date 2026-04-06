import React, { useState, useEffect } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import "./App.css";

/* ---------------- LOGIN COMPONENT ---------------- */

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const storedUser = JSON.parse(localStorage.getItem("user"));

    // If no user registered yet → auto register
    if (!storedUser) {
      localStorage.setItem(
        "user",
        JSON.stringify({ username, password })
      );
      localStorage.setItem("isLoggedIn", "true");
      navigate("/dashboard");
      return;
    }

    // Check credentials
    if (
      username === storedUser.username &&
      password === storedUser.password
    ) {
      localStorage.setItem("isLoggedIn", "true");
      navigate("/dashboard");
    } else {
      setError("Invalid Username or Password");
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h1>Hospital Login</h1>
        <form onSubmit={handleLogin} className="form">
          <input
            type="text"
            placeholder="Username"
            required
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            required
            onChange={(e) => setPassword(e.target.value)}
          />
          <button className="primary-btn">Login</button>
        </form>

        {error && (
          <p style={{ color: "red", textAlign: "center" }}>
            {error}
          </p>
        )}
      </div>
    </div>
  );
}

/* ---------------- DASHBOARD COMPONENT ---------------- */

function Dashboard() {
  const navigate = useNavigate();

  const [patients, setPatients] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    diagnosis: "",
    gender:""
  });
  const [editIndex, setEditIndex] = useState(null);

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (!isLoggedIn) {
      navigate("/");
    }

    const savedPatients = JSON.parse(localStorage.getItem("patients"));
    if (savedPatients) {
      setPatients(savedPatients); 
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("patients", JSON.stringify(patients));
  }, [patients]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editIndex !== null) {
      const updatedPatients = [...patients];
      updatedPatients[editIndex] = formData;
      setPatients(updatedPatients);
      setEditIndex(null);
    } else {
      setPatients([...patients, formData]);
    }

    setFormData({ name: "", age: "", diagnosis: "",gender:"" });
  };

  const handleEdit = (index) => {
    setFormData(patients[index]);
    setEditIndex(index);
  };

  const handleDelete = (index) => {
    const updatedPatients = patients.filter((_, i) => i !== index);
    setPatients(updatedPatients);
  };

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/");
  };

  return (
    <div className="container">
      <div className="card">
        <h1>🏥 Hospital Management Portal</h1>
        <button className="delete-btn" onClick={handleLogout}>
          Logout
        </button>

        <form onSubmit={handleSubmit} className="form">
          <input
            type="text"
            name="name"
            placeholder="Patient Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="number"
            name="age"
            placeholder="Age"
            value={formData.age}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="diagnosis"
            placeholder="Diagnosis"
            value={formData.diagnosis}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="gender"
            placeholder="Gender"
            value={formData.gender}
            onChange={handleChange}
            required
            />
          <button className="primary-btn">
            {editIndex !== null ? "Update Patient" : "Add Patient"}
          </button>
        </form>
      </div>

      <div className="card">
        <h2>Patient Records</h2>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Age</th>
              <th>Diagnosis</th>
              <th>Gender</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((patient, index) => (
              <tr key={index}>
                <td>{patient.name}</td>
                <td>{patient.age}</td>
                <td>{patient.diagnosis}</td>
                <td>{patient.gender}</td>
                <td>
                  <button
                    className="edit-btn"
                    onClick={() => handleEdit(index)}
                  >
                    Edit
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(index)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ---------------- ROUTES ---------------- */

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  );
}

export default App;
