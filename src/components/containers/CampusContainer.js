/*==================================================
CampusContainer.js

The Container component is responsible for stateful logic and data fetching, and
passes data (if any) as props to the corresponding View component.
If needed, it also defines the component's "connect" function.
================================================== */
import Header from './Header';
import React, { Component } from "react";
import { connect } from "react-redux";
import { 
  fetchCampusThunk,
  fetchAllStudentsThunk,
  editStudentThunk,
  deleteCampusThunk
} from "../../store/thunks";

import { CampusView } from "../views";

class CampusContainer extends Component {
  state = {
    loading: true,
    error: null,
  };

  // Get the specific campus data from back-end database
  async componentDidMount() {
    const campusId = this.props.match.params.id;
    this.setState({ loading: true, error: null });
    try {
      await Promise.all([
        this.props.fetchCampus(campusId),
        this.props.fetchAllStudents()
      ]);
    } catch (err) {
      this.setState({ error: "Failed to load campus." });
    }
    this.setState({ loading: false });
  }

  handleUpdateStudentCampus = async (studentId, campusId) => {
    await this.props.editStudent({
      id: studentId,
      campusId: campusId,
    });
    // Optionally, refetch campus to refresh its students list
    this.props.fetchCampus(this.props.match.params.id);
  };

  handleDeleteCampus = async () => {
    const campusId = this.props.campus.id;
    if (!campusId) return;
    try {
      await this.props.deleteCampus(campusId);
      this.props.history.push('/campuses');
    } catch (err) {
      this.setState({ error: "Failed to delete campus." });
    }
  };

  // Render a Campus view by passing campus data as props to the corresponding View component
  render() {
    const { loading, error } = this.state;

    return (
      <div>
        <Header />
        {loading && <p>Loading campus...</p>}
        {error && <p style={{ color: "red" }}>{error}</p>}
        {!loading && !error && (
          <CampusView 
            campus={this.props.campus}
            allStudents={this.props.allStudents}
            updateStudentCampus={this.handleUpdateStudentCampus}
            onDelete={this.handleDeleteCampus}
          />
        )}
      </div>
    );
  }
}

// The following 2 input arguments are passed to the "connect" function used by "CampusContainer" component to connect to Redux Store.
// 1. The "mapState" argument specifies the data from Redux Store that the component needs.
// The "mapState" is called when the Store State changes, and it returns a data object of "campus".
const mapState = (state) => {
  return {
    campus: state.campus,  // Get the State object from Reducer "campus"
    allStudents: state.allStudents,
  };
};
// 2. The "mapDispatch" argument is used to dispatch Action (Redux Thunk) to Redux Store.
// The "mapDispatch" calls the specific Thunk to dispatch its action. The "dispatch" is a function of Redux Store.
const mapDispatch = (dispatch) => {
  return {
    fetchCampus: (id) => dispatch(fetchCampusThunk(id)),
    fetchAllStudents: () => dispatch(fetchAllStudentsThunk()),
    editStudent: (student) => dispatch(editStudentThunk(student)),
    deleteCampus: (id) => dispatch(deleteCampusThunk(id)),
  };
};

// Export store-connected container by default
// CampusContainer uses "connect" function to connect to Redux Store and to read values from the Store 
// (and re-read the values when the Store State updates).
export default connect(mapState, mapDispatch)(CampusContainer);
