/*==================================================
CampusView.js

The Views component is responsible for rendering web page with data provided by the corresponding Container component.
It constructs a React component to display a single campus and its students (if any).
================================================== */
import { Link } from "react-router-dom";

// Take in props data to construct the component
const CampusView = (props) => {
  const { campus } = props;

  if (!campus || !campus.id) {
    return <div>Loading campus...</div>;
  }

  const hasStudents = campus.students && campus.students.length > 0;

  // Render a single Campus view with list of its students
  return (
    <div>
      <h1>{campus.name}</h1>
      {campus.imageUrl && (
        <img
          src={campus.imageUrl}
          alt={campus.name}
          style={{ maxWidth: "400px", height: "auto" }}
        />
      )}
      <p>{campus.address}</p>
      <p>{campus.description}</p>

      <h2>Enrolled Students</h2>
      {!hasStudents && <p>There are no students currently enrolled at this campus.</p>}
      {hasStudents &&
        campus.students.map((student) => {
          const name = student.firstname + " " + student.lastname;
          return (
            <div key={student.id}>
              <Link to={`/student/${student.id}`}>
                <h3>{name}</h3>
              </Link>
            </div>
          );
        })}

      <div style={{ marginTop: "1.5rem" }}>
        <Link to={`/campus/${campus.id}/edit`}>
          <button>Edit Campus</button>
        </Link>
      </div>
    </div>
  );
};

export default CampusView;
