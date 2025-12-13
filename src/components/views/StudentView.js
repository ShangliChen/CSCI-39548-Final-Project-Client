/*==================================================
StudentView.js

The Views component is responsible for rendering web page with data provided by the corresponding Container component.
It constructs a React component to display the single student view page.
================================================== */
import { Link } from "react-router-dom";
import NoImage from "../../assets/no-image.jpg";

const StudentView = (props) => {
  const { student, campuses, onDelete, onChangeCampus } = props;

  if (!student || !student.id) {
    return <div>Loading student...</div>;
  }

  const fullName = `${student.firstname} ${student.lastname}`;
  const hasCampus = !!student.campus;
  const selectedCampusId = hasCampus ? student.campus.id : "";

  // Always show an image (use default placeholder if missing/empty)
  const imgSrc =
    student.imageUrl && student.imageUrl.trim() !== ""
      ? student.imageUrl
      : NoImage;

  // Render a single Student view
  return (
    <div>
      <h1>{fullName}</h1>

      <img
        src={imgSrc}
        alt={fullName}
        style={{ maxWidth: "250px", height: "auto" }}
        onError={(e) => {
          // If the provided URL is broken, fallback to default image
          e.target.onerror = null;
          e.target.src = NoImage;
        }}
      />

      <p>Email: {student.email}</p>
      <p>
        GPA:{" "}
        {student.gpa !== null && student.gpa !== undefined ? student.gpa : "N/A"}
      </p>

      {hasCampus ? (
        <h3>
          Enrolled at:{" "}
          <Link to={`/campus/${student.campus.id}`}>{student.campus.name}</Link>
        </h3>
      ) : (
        <h3>This student is not enrolled at a campus.</h3>
      )}

      <div style={{ marginTop: "1.5rem" }}>
        <h4>Change Campus</h4>
        <select
          value={selectedCampusId}
          onChange={(e) =>
            onChangeCampus(e.target.value ? parseInt(e.target.value, 10) : null)
          }
        >
          <option value="">No campus</option>
          {campuses &&
            campuses.map((campus) => (
              <option key={campus.id} value={campus.id}>
                {campus.name}
              </option>
            ))}
        </select>
      </div>

      <div style={{ marginTop: "1.5rem" }}>
        <Link to={`/student/${student.id}/edit`}>
          <button style={{ marginRight: "0.5rem" }}>Edit Student</button>
        </Link>
        <button onClick={onDelete}>Delete Student</button>
      </div>
    </div>
  );
};

export default StudentView;
