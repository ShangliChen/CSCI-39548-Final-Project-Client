/*==================================================
EditStudentContainer.js

The Container component is responsible for stateful logic and data fetching, and
passes data (if any) as props to the corresponding View component.
If needed, it also defines the component's "connect" function.
================================================== */
import Header from './Header';
import React, { Component } from 'react';
import { connect } from 'react-redux';
import { Redirect } from 'react-router-dom';

import { EditStudentView } from '../views';
import { fetchStudentThunk, editStudentThunk } from '../../store/thunks';

class EditStudentContainer extends Component {
  constructor(props) {
    super(props);
    this.state = {
      firstname: '',
      lastname: '',
      email: '',
      imageUrl: '',
      gpa: '',
      campusId: '',
      errors: {},
      redirect: false,
      redirectId: null,
    };
  }

  componentDidMount() {
    const studentId = this.props.match.params.id;
    this.props.fetchStudent(studentId);
  }

  componentDidUpdate(prevProps) {
    if (
      prevProps.student.id !== this.props.student.id &&
      this.props.student.id
    ) {
      const { firstname, lastname, email, imageUrl, gpa, campusId } = this.props.student;
      this.setState({
        firstname: firstname || '',
        lastname: lastname || '',
        email: email || '',
        imageUrl: imageUrl || '',
        gpa: gpa !== null && gpa !== undefined ? String(gpa) : '',
        campusId: campusId || '',
      });
    }
  }

  handleChange = (event) => {
    const { name, value } = event.target;
    this.setState(
      prevState => ({
        ...prevState,
        [name]: value,
      }),
      () => {
        const errors = this.validate();
        this.setState({ errors });
      }
    );
  };

  validate = () => {
    const errors = {};
    if (!this.state.firstname.trim()) {
      errors.firstname = "First name is required";
    }
    if (!this.state.lastname.trim()) {
      errors.lastname = "Last name is required";
    }
    if (!this.state.email.trim()) {
      errors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(this.state.email)) {
      errors.email = "Email is invalid";
    }
    if (this.state.gpa !== "" && this.state.gpa !== null) {
      const gpaVal = parseFloat(this.state.gpa);
      if (isNaN(gpaVal) || gpaVal < 0 || gpaVal > 4) {
        errors.gpa = "GPA must be between 0.0 and 4.0";
      }
    }
    return errors;
  }

  handleSubmit = async (event) => {
    event.preventDefault();

    const errors = this.validate();
    if (Object.keys(errors).length > 0) {
      this.setState({ errors });
      return;
    }

    const gpaVal = this.state.gpa === "" ? null : parseFloat(this.state.gpa);

    const updatedStudent = {
      id: this.props.student.id,
      firstname: this.state.firstname,
      lastname: this.state.lastname,
      email: this.state.email,
      imageUrl: this.state.imageUrl,
      gpa: gpaVal,
      campusId: this.state.campusId || null,
    };

    await this.props.editStudent(updatedStudent);

    this.setState({
      redirect: true,
      redirectId: updatedStudent.id,
    });
  };

  componentWillUnmount() {
    this.setState({ redirect: false, redirectId: null });
  }

  render() {
    if (this.state.redirect) {
      return <Redirect to={`/student/${this.state.redirectId}`} />;
    }

    return (
      <div>
        <Header />
        <EditStudentView
          student={this.props.student}
          handleChange={this.handleChange}
          handleSubmit={this.handleSubmit}
          errors={this.state.errors}
        />
      </div>
    );
  }
}

const mapState = (state) => {
  return {
    student: state.student,
  };
};

const mapDispatch = (dispatch) => {
  return {
    fetchStudent: (id) => dispatch(fetchStudentThunk(id)),
    editStudent: (student) => dispatch(editStudentThunk(student)),
  };
};

export default connect(mapState, mapDispatch)(EditStudentContainer);
