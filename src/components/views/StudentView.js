/*==================================================
StudentView.js

The Views component is responsible for rendering web page with data provided by the corresponding Container component.
It constructs a React component to display the single student view page.
================================================== */
import { Link } from "react-router-dom";

const StudentView = (props) => {
  const { student } = props;

  if (!student || !student.id) {
    return <div>Loading student...</div>;
  }

  const fullName = `${student.firstname} ${student.lastname}`;
  const hasCampus = !!student.campus;

  // Render a single Student view 
  return (
    <div>
      <h1>{fullName}</h1>

      {hasCampus ? (
        <h3>
          Enrolled at:{" "}
          <Link to={`/campus/${student.campus.id}`}>
            {student.campus.name}
          </Link>
        </h3>
      ) : (
        <h3>This student is not enrolled at a campus.</h3>
      )}

      <div style={{ marginTop: "1.5rem" }}>
        <Link to={`/student/${student.id}/edit`}>
          <button>Edit Student</button>
        </Link>
      </div>
    </div>
  );
};

export default StudentView;
