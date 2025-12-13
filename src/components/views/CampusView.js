/*==================================================
CampusView.js

The Views component is responsible for rendering web page with data provided by the corresponding Container component.
It constructs a React component to display a single campus and its students (if any).
================================================== */
import { useState } from "react";
import { Link } from "react-router-dom";
import NoImage from "../../assets/no-image.jpg";

// Take in props data to construct the component
const CampusView = (props) => {
  const { campus, allStudents, updateStudentCampus, onDelete } = props;

  const [selectedStudentId, setSelectedStudentId] = useState("");

  if (!campus || !campus.id) {
    return <div>Loading campus...</div>;
  }

  const hasStudents = campus.students && campus.students.length > 0;
  const availableStudents =
    allStudents && allStudents.length
      ? allStudents.filter(
          (student) =>
            student.campusId === null || student.campusId === undefined
        )
      : [];

  const handleAddExistingStudent = (e) => {
    e.preventDefault();
    if (!selectedStudentId) return;
    updateStudentCampus(parseInt(selectedStudentId, 10), campus.id);
    setSelectedStudentId("");
  };

  // Always show an image (use default placeholder if missing/empty)
  const imgSrc =
    campus.imageUrl && campus.imageUrl.trim() !== "" ? campus.imageUrl : NoImage;

  // Render a single Campus view with list of its students
  return (
    <div>
      <h1>{campus.name}</h1>

      <img
        src={imgSrc}
        alt={campus.name}
        style={{ maxWidth: "400px", height: "auto" }}
        onError={(e) => {
          // If the provided URL is broken, fallback to default image
          e.target.onerror = null;
          e.target.src = NoImage;
        }}
      />

      <p>{campus.address}</p>
      <p>{campus.description}</p>

      <h2>Enrolled Students</h2>
      {!hasStudents && (
        <p>There are no students currently enrolled at this campus.</p>
      )}
      {hasStudents &&
        campus.students.map((student) => {
          const name = student.firstname + " " + student.lastname;
          return (
            <div key={student.id}>
              <Link to={`/student/${student.id}`}>
                <h3>{name}</h3>
              </Link>
              <button
                onClick={() => updateStudentCampus(student.id, null)}
                style={{ marginLeft: "0.5rem" }}
              >
                Remove from campus
              </button>
            </div>
          );
        })}

      <div style={{ marginTop: "1.5rem" }}>
        <Link to={`/newstudent?campusId=${campus.id}`}>
          <button>Add New Student to This Campus</button>
        </Link>
      </div>

      {availableStudents.length > 0 && (
        <div style={{ marginTop: "1.5rem" }}>
          <h3>Add Existing Student to This Campus</h3>
          <form onSubmit={handleAddExistingStudent}>
            <select
              value={selectedStudentId}
              onChange={(e) => setSelectedStudentId(e.target.value)}
            >
              <option value="">Select a student</option>
              {availableStudents.map((student) => {
                const name = student.firstname + " " + student.lastname;
                return (
                  <option key={student.id} value={student.id}>
                    {name}
                  </option>
                );
              })}
            </select>
            <button type="submit" style={{ marginLeft: "0.5rem" }}>
              Add to campus
            </button>
          </form>
        </div>
      )}

      <div style={{ marginTop: "1.5rem" }}>
        <Link to={`/campus/${campus.id}/edit`}>
          <button style={{ marginRight: "0.5rem" }}>Edit Campus</button>
        </Link>
        <button onClick={onDelete}>Delete Campus</button>
      </div>
    </div>
  );
};

export default CampusView;
