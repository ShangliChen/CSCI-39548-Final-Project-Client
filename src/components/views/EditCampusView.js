/*==================================================
EditCampusView.js

The Views component is responsible for rendering web page with data provided by the corresponding Container component.
It constructs a React component to display the edit campus page.
================================================== */
import Button from '@material-ui/core/Button';
import Typography from '@material-ui/core/Typography';
import { makeStyles } from '@material-ui/core/styles';

// Create styling for the input form
const useStyles = makeStyles(() => ({
  formContainer: {  
    width: '500px',
    backgroundColor: '#f0f0f5',
    borderRadius: '5px',
    margin: 'auto',
  },
  formTitle: {
    backgroundColor:'#c5c8d6',
    marginBottom: '15px',
    textAlign: 'center',
    borderRadius: '5px 5px 0px 0px',
    padding: '3px'
  },
}));

const EditCampusView = (props) => {
  const { campus, handleChange, handleSubmit, errors } = props;
  const classes = useStyles();

  if (!campus || !campus.id) {
    return <div>Loading campus...</div>;
  }

  return (
    <div>
      <h1>Edit Campus</h1>

      <div className={classes.root}>
        <div className={classes.formContainer}>
          <div className={classes.formTitle}>
            <Typography style={{fontWeight: 'bold', fontFamily: 'Courier, sans-serif', fontSize: '20px', color: '#11153e'}}>
              Edit Campus Information
            </Typography>
          </div>
          <form style={{textAlign: 'center'}} onSubmit={(e) => handleSubmit(e)}>
            <label style={{color:'#11153e', fontWeight: 'bold'}}>Name: </label>
            <input
              type="text"
              name="name"
              defaultValue={campus.name}
              onChange={(e) => handleChange(e)}
            />
            {errors.name && <div style={{ color: 'red' }}>{errors.name}</div>}
            <br/>
            <br/>

            <label style={{color:'#11153e', fontWeight: 'bold'}}>Address: </label>
            <input
              type="text"
              name="address"
              defaultValue={campus.address}
              onChange={(e) => handleChange(e)}
            />
            {errors.address && <div style={{ color: 'red' }}>{errors.address}</div>}
            <br/>
            <br/>

            <label style={{color:'#11153e', fontWeight: 'bold'}}>Description: </label>
            <input
              type="text"
              name="description"
              defaultValue={campus.description}
              onChange={(e) => handleChange(e)}
            />
            <br/>
            <br/>

            <label style={{color:'#11153e', fontWeight: 'bold'}}>Image URL: </label>
            <input
              type="text"
              name="imageUrl"
              defaultValue={campus.imageUrl}
              onChange={(e) => handleChange(e)}
            />
            <br/>
            <br/>

            <Button variant="contained" color="primary" type="submit">
              Save
            </Button>
            <br/>
            <br/>
          </form>
        </div>
      </div>
    </div>    
  );
}

export default EditCampusView;

