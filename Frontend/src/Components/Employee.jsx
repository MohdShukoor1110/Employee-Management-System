import { useContext, useState } from 'react'
import { Link } from 'react-router-dom'
import { UserPlus } from 'lucide-react'

import './Employee.css';
import { AppContext } from '../Context/AppContext';

function Employee() {
    const { role, employee, deleteEmployee, updateEmployee } = useContext(AppContext);

    const [editId, setEditId] = useState(null);
    const [formData, setFormData] = useState({})

    const handleEdit = (emp) => {
        setEditId(emp.id);
        setFormData(emp);
    };

    const handleChange = (e) => {
        setFormData( { ...formData, [e.target.name] : e.target.value } );
    };

    const handleUpdate = (e) => {
        e.preventDefault();
        updateEmployee(editId, formData);
        setEditId(null);
    };

    return (
        <>
            <div className='d-flex justify-content-center mt-2'>
                <div className='table-responsive bg-primary-subtle mx-2'>
                    <table className='table table-borderless bg-primary-subtle'>
                        <thead className='p-1'>
                            <tr>
                                <th scope='col' >Id</th>
                                <th scope='col' >Name</th>
                                <th scope='col' >Email</th>
                                <th scope='col' >Role</th>
                                <th scope='col' >Department</th>
                                <th scope='col' >Salary</th>
                                <th scope='col' >Gender</th>
                                <th scope='col' >Joining Date</th>
                                {role === 'Admin' ? <th scope='col' >Actions</th> : ''}
                            </tr>
                        </thead>

                        { employee.length > 0 && (
                        <tbody>
                            { employee.map((emp) => (
                            <tr key={ emp._id } >
                                {/* Id */}
                                <td>
                                    { emp.id }
                                </td>
                                {/* Name */}
                                <td>
                                    {editId === emp.id ?
                                        (<input
                                            type="text"
                                            name='name'
                                            value={ formData.name }
                                            autoComplete='off'
                                            onChange={ handleChange }
                                            style={{width:'100px'}}
                                        />) 
                                    : ( emp.name ) }
                                </td>
                                {/* Email */}
                                <td>
                                    {editId === emp.id ? 
                                        (<input
                                            type="text"
                                            name='email'
                                            value={ formData.email }
                                            autoComplete='off'
                                            onChange={ handleChange }
                                        />)
                                    : (emp.email) }
                                </td>
                                {/* Role */}
                                <td>
                                    {editId === emp.id ?
                                        (<select name='role' value={ formData.role } onChange={ handleChange } className='form-data' style={{width:'100px'}}>
                                            <option value="">Select Role</option>
                                            <option value="Hr">Hr</option>
                                            <option value="Manager">Manager</option>
                                            <option value="Employee">Employee</option>
                                        </select>)
                                    : (emp.role) }
                                </td>
                                {/* Department */}
                                <td>
                                    {editId === emp.id ?
                                        (<input
                                            type="text"
                                            name='department'
                                            value={ formData.department }
                                            autoComplete='off'
                                            onChange={ handleChange }
                                            style={{width:'100px'}}
                                        />)
                                    : (emp.department) }
                                </td>
                                {/* Salary */}
                                <td>
                                    {editId === emp.id ?
                                        (<input
                                            type="text"
                                            name='salary'
                                            value={ formData.salary }
                                            autoComplete='off'
                                            onChange={ handleChange }
                                            style={{width:'100px'}}
                                        />)
                                    : (emp.salary) }
                                </td>
                                {/* Gender */}
                                <td>
                                    { emp.gender }
                                </td>
                                {/* Joining Date */}
                                <td>
                                    { emp.joiningDate.slice(0, 10) }
                                </td>
                                <td>
                                    {editId === emp.id ?
                                    (<button type='submit' onClick={ handleUpdate }>
                                        Save
                                    </button>)
                                    :
                                    (<button type='submit' onClick={ () => handleEdit(emp) }>
                                        Edit
                                    </button>)}
                                    <button type='submit' onClick={ () => deleteEmployee(emp.id) }>
                                        Delete
                                    </button>
                                </td>
                            </tr>
                            ))}
                        </tbody>
                        ) }


                    </table>
                </div>
                {role==='Admin' ? <div>
                    <button
                        type="button"
                        className="btn btn-primary rounded-circle position-fixed d-flex align-items-center justify-content-center text-white bottom-0 end-0 m-3"
                        style={{ width: '56px', height: '56px', zIndex: 1030 }}
                        aria-label="Add"
                    >
                        <Link to='/createEmployee' className='text-white '><UserPlus size={30}/></Link>
                    </button>
                </div> : ''}
            </div>
        </>
    )
}

export default Employee