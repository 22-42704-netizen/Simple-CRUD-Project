import './App.css';
import { useState } from "react";
import Axios from 'axios';

function App() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [country, setCountry] = useState("");
  const [position, setPosition] = useState("");
  const [wage, setWage] = useState("");
  const [showEmployees, setShowEmployees] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [employeeList, setEmployeeList] = useState([]);

  const addEmployee = () => {
    if (editingId) {
      // Update existing employee
      Axios.put(`http://localhost:3001/update/${editingId}`, {
        name: name,
        age: age,
        country: country,
        position: position,
        wage: wage
      }).then(() => {
        getEmployees();
        clearForm();
      });
    } else {
      // Add new employee
      Axios.post('http://localhost:3001/create', {
        name: name,
        age: age,
        country: country,
        position: position,
        wage: wage
      }).then(() => {
        getEmployees();
        clearForm();
      });
    }
  };

  const clearForm = () => {
    setName("");
    setAge("");
    setCountry("");
    setPosition("");
    setWage("");
    setEditingId(null);
  };

  const getEmployees = () => {
    Axios.get('http://localhost:3001/employees').then((response) => {
      setEmployeeList(response.data);
    });
  };

  const toggleEmployees = () => {
    if (!showEmployees) {
      getEmployees();
    }
    setShowEmployees(!showEmployees);
  };

  const editEmployee = (employee) => {
    setName(employee.name);
    setAge(employee.age);
    setCountry(employee.country);
    setPosition(employee.position);
    setWage(employee.wage);
    setEditingId(employee.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const archiveEmployee = (id) => {
    Axios.put(`http://localhost:3001/archive/${id}`).then(() => {
      getEmployees();
    });
  };

  const deleteEmployee = (id) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      Axios.delete(`http://localhost:3001/delete/${id}`).then(() => {
        getEmployees();
      });
    }
  };

  const restoreEmployee = (id) => {
    Axios.put(`http://localhost:3001/restore/${id}`).then(() => {
      getEmployees();
    });
  };

return (
  <div className="App">
    <div className="information">
      <h2>{editingId ? "Edit Employee" : "Add Employee"}</h2>
      
      <label>NAME</label>
      <input 
        type="text"
        placeholder="Full name"
        value={name}
        onChange={(event) => {
          setName(event.target.value)
        }}
      />
      
      <label>AGE</label>
      <input 
        type="number"
        placeholder="Age"
        value={age}
        onChange={(event) => {
          setAge(event.target.value)
        }}
      />
      
      <label>COUNTRY</label>
      <input 
        type="text"
        placeholder="Country"
        value={country}
        onChange={(event) => {
          setCountry(event.target.value)
        }}
      />
      
      <label>POSITION</label>
      <input 
        type="text"
        placeholder="Job title"
        value={position}
        onChange={(event) => {
          setPosition(event.target.value)
        }}
      />
      
      <label>WAGE (YEAR)</label>
      <input 
        type="number"
        placeholder="Annual wage"
        value={wage}
        onChange={(event) => {
          setWage(event.target.value)
        }}
      />
      
      <button className="add-button" onClick={addEmployee}>
        {editingId ? "Update Employee" : "Add Employee"}
      </button>
      {editingId && (
        <button className="toggle-button" onClick={clearForm}>
          Cancel Edit
        </button>
      )}
      <button className="toggle-button" onClick={toggleEmployees}>
        {showEmployees ? "Hide Employees" : "Show Employees"}
      </button>
    </div>

{showEmployees && (
  <div className='employees'>
    <div className="employees-section">
      <h3>Active Employees</h3>
      {employeeList.filter(e => !e.archived).map((val) => {
        const initials = val.name.split(' ').map(n => n[0]).join('').toUpperCase();
        return (
          <div className='employee' key={val.id}>
            <div style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
              <div className="employee-avatar">{initials}</div>
              <div className="employee-info">
                <div className="employee-header">
                  <div>
                    <p className="employee-name">{val.name}</p>
                    <p className="employee-position">{val.position}</p>
                  </div>
                  <div className="employee-wage">₱{val.wage.toLocaleString()}</div>
                </div>
                <div className="employee-details">
                  <div className="employee-detail-item">
                    <span>Age: {val.age}</span>
                  </div>
                  <div className="employee-detail-item">
                    <span>{val.country}</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="employee-actions">
              <button className="edit-button" onClick={() => editEmployee(val)}>
                Edit
              </button>
              <button className="archive-button" onClick={() => archiveEmployee(val.id)}>
                Archive
              </button>
            </div>
          </div>
        );
      })}
    </div>

    <div className="employees-section">
      <h3>Archived Employees</h3>
      {employeeList.filter(e => e.archived).map((val) => {
        const initials = val.name.split(' ').map(n => n[0]).join('').toUpperCase();
        return (
          <div className='employee archived' key={val.id}>
            <div style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
              <div className="employee-avatar">{initials}</div>
              <div className="employee-info">
                <div className="employee-header">
                  <div>
                    <p className="employee-name">{val.name}</p>
                    <p className="employee-position">{val.position}</p>
                  </div>
                  <div className="employee-wage">₱{val.wage.toLocaleString()}</div>
                </div>
                <div className="employee-details">
                  <div className="employee-detail-item">
                    <span>Age: {val.age}</span>
                  </div>
                  <div className="employee-detail-item">
                    <span>{val.country}</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="employee-actions">
              <button className="restore-button" onClick={() => restoreEmployee(val.id)}>
                Restore
              </button>
              <button className="delete-button" onClick={() => deleteEmployee(val.id)}>
                Delete
              </button>
            </div>
          </div>
        );
      })}
    </div>
  </div>
)}
  </div>
);
}

export default App;