import Student from "./Student";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Student List</h1>

      <Student name="Nivedita" age={19} course="AI/ML" />
      <Student name="Kinjal" age={19} course="Computer Science Engineering" />
      <Student name="kshitija" age={20} course="Computer Science Engineering" />
      <Student name="Sneha" age={20} course="Computer Science Engineering" />
      <Student name="Aavani" age={19} course="Computer Science Engineering" />
      <Student name="Sweta" age={22} course="IT" />
    </div>
  );
}

export default App;

