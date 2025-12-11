/*==================================================
StudentContainer.js

The Container component is responsible for stateful logic and data fetching, and
passes data (if any) as props to the corresponding View component.
If needed, it also defines the component's "connect" function.
================================================== */
import Header from './Header';
import React, { Component } from "react";
import { connect } from "react-redux";
import { 
  fetchStudentThunk,
  fetchAllCampusesThunk,
  deleteStudentThunk,
  editStudentThunk
} from "../../store/thunks";
import { StudentView } from "../views";

class StudentContainer extends Component {
  state = {
    loading: true,
    error: null,
  };

  // Get student data from back-end database
  async componentDidMount() {
    const studentId = this.props.match.params.id;
    this.setState({ loading: true, error: null });
    try {
      await Promise.all([
        this.props.fetchStudent(studentId),
        this.props.fetchAllCampuses()
      ]);
    } catch (err) {
      this.setState({ error: "Failed to load student." });
    }
    this.setState({ loading: false });
  }

  handleDeleteStudent = async () => {
    const studentId = this.props.student.id;
    if (!studentId) return;
    try {
      await this.props.deleteStudent(studentId);
      this.props.history.push('/students');
    } catch (err) {
      this.setState({ error: "Failed to delete student." });
    }
  };

  handleChangeCampus = async (campusId) => {
    const studentId = this.props.student.id;
    if (!studentId) return;
    const payload = {
      id: studentId,
      campusId: campusId || null,
    };
    try {
      await this.props.editStudent(payload);
      this.props.fetchStudent(studentId);
    } catch (err) {
      this.setState({ error: "Failed to update student's campus." });
    }
  };

  // Render Student view by passing student data as props to the corresponding View component
  render() {
    const { loading, error } = this.state;

    return (
      <div>
        <Header />
        {loading && <p>Loading student...</p>}
        {error && <p style={{ color: "red" }}>{error}</p>}
        {!loading && !error && (
          <StudentView 
            student={this.props.student}
            campuses={this.props.allCampuses}
            onDelete={this.handleDeleteStudent}
            onChangeCampus={this.handleChangeCampus}
          />
        )}
      </div>
    );
  }
}

// The following 2 input arguments are passed to the "connect" function used by "StudentContainer" to connect to Redux Store.  
// The following 2 input arguments are passed to the "connect" function used by "AllCampusesContainer" component to connect to Redux Store.
const mapState = (state) => {
  return {
    student: state.student,  // Get the State object from Reducer "student"
    allCampuses: state.allCampuses,
  };
};
// 2. The "mapDispatch" argument is used to dispatch Action (Redux Thunk) to Redux Store.
// The "mapDispatch" calls the specific Thunk to dispatch its action. The "dispatch" is a function of Redux Store.
const mapDispatch = (dispatch) => {
  return {
    fetchStudent: (id) => dispatch(fetchStudentThunk(id)),
    fetchAllCampuses: () => dispatch(fetchAllCampusesThunk()),
    deleteStudent: (id) => dispatch(deleteStudentThunk(id)),
    editStudent: (student) => dispatch(editStudentThunk(student)),
  };
};

// Export store-connected container by default
// StudentContainer uses "connect" function to connect to Redux Store and to read values from the Store 
// (and re-read the values when the Store State updates).
export default connect(mapState, mapDispatch)(StudentContainer);
