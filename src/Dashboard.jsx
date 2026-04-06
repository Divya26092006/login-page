import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  // 🔹 Patient form states
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [disease, setDisease] = useState("");

  // 🔹 Patient list state
  const [patients, setPatients] = useState([]);

  // 🔹 Load patients from localStorage when page loads
  useEffect(() => {
    const storedPatients = JSON.parse(localStorage.getItem("patients"));
    if (storedPatients) {
      setPatients(storedPatients);
    }
  }, []);

  // 🔹 Add patient function
  const handleAddPatient = (e) => {
    e.preventDefault();

    const newPatient = {
      id: Date.now(),
      name,
      age,
      disease,
    };

    const updatedPatients = [...patients, newPatient];

    setPatients(updatedPatients);

    localStorage.setItem("patients", JSON.stringify(updatedPatients));

    // Clear input fields
    setName("");
    setAge("");
    setDisease("");
  };

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <div style={styles.container}>
      <h1>Hospital Management Dashboard 🏥</h1>

      {/* 🔹 Patient Form */}
      <form onSubmit={handleAddPatient} style={styles.form}>
        <input
          type="text"
          placeholder="Patient Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Disease"
          value={disease}
          onChange={(e) => setDisease(e.target.value)}
          required
        />

        <button type="submit">Add Patient</button>
      </form>

      {/* 🔹 Patient Records Table */}
      <table style={styles.table}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Disease</th>
          </tr>
        </thead>
        <tbody>
          {patients.map((patient) => (
            <tr key={patient.id}>
              <td>{patient.name}</td>
              <td>{patient.age}</td>
              <td>{patient.disease}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <button onClick={handleLogout} style={styles.logout}>
        Logout
      </button>
    </div>
  );
}

const styles = {
  container: {
    padding: "40px",
    textAlign: "center",
  },
  form: {
    marginBottom: "30px",
    display: "flex",
    justifyContent: "center",
    gap: "10px",
  },
  table: {
    margin: "0 auto",
    borderCollapse: "collapse",
    width: "70%",
  },
  logout: {
    marginTop: "30px",
    padding: "10px",
    backgroundColor: "red",
    color: "white",
    border: "none",
    cursor: "pointer",
  },
};

export default Dashboard;
