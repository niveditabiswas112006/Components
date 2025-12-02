function Student({ name, age, course }) {
    return (
    <div style={{ 
        marginBottom: "15px",
        padding: "10px",
        border: "1px solid #ccc",
        borderRadius: "8px"
    }}>
        <h3>Student Name: {name}</h3>
        <p>Age: {age}</p>
        <p>Course: {course}</p>
    </div>
    );
}

export default Student;
