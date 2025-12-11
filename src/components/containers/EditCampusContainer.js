/*==================================================
EditCampusContainer.js

The Container component is responsible for stateful logic and data fetching, and
passes data (if any) as props to the corresponding View component.
If needed, it also defines the component's "connect" function.
================================================== */
import Header from './Header';
import React, { Component } from 'react';
import { connect } from 'react-redux';
import { Redirect } from 'react-router-dom';

import { EditCampusView } from '../views';
import { fetchCampusThunk, editCampusThunk } from '../../store/thunks';

class EditCampusContainer extends Component {
  constructor(props) {
    super(props);
    this.state = {
      name: '',
      address: '',
      description: '',
      imageUrl: '',
      errors: {},
      redirect: false,
      redirectId: null,
    };
  }

  componentDidMount() {
    const campusId = this.props.match.params.id;
    this.props.fetchCampus(campusId);
  }

  componentDidUpdate(prevProps) {
    if (
      prevProps.campus.id !== this.props.campus.id &&
      this.props.campus.id
    ) {
      const { name, address, description, imageUrl } = this.props.campus;
      this.setState({
        name: name || '',
        address: address || '',
        description: description || '',
        imageUrl: imageUrl || '',
      });
    }
  }

  validate = () => {
    const errors = {};
    if (!this.state.name.trim()) {
      errors.name = 'Name is required';
    }
    if (!this.state.address.trim()) {
      errors.address = 'Address is required';
    }
    return errors;
  };

  handleChange = (event) => {
    this.setState({
      [event.target.name]: event.target.value,
    });
  };

  handleSubmit = async (event) => {
    event.preventDefault();

    const errors = this.validate();
    if (Object.keys(errors).length > 0) {
      this.setState({ errors });
      return;
    }

    const updatedCampus = {
      id: this.props.campus.id,
      name: this.state.name,
      address: this.state.address,
      description: this.state.description,
      imageUrl: this.state.imageUrl,
    };

    await this.props.editCampus(updatedCampus);

    this.setState({
      redirect: true,
      redirectId: updatedCampus.id,
    });
  };

  componentWillUnmount() {
    this.setState({ redirect: false, redirectId: null });
  }

  render() {
    if (this.state.redirect) {
      return <Redirect to={`/campus/${this.state.redirectId}`} />;
    }

    return (
      <div>
        <Header />
        <EditCampusView
          campus={this.props.campus}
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
    campus: state.campus,
  };
};

const mapDispatch = (dispatch) => {
  return {
    fetchCampus: (id) => dispatch(fetchCampusThunk(id)),
    editCampus: (campus) => dispatch(editCampusThunk(campus)),
  };
};

export default connect(mapState, mapDispatch)(EditCampusContainer);

