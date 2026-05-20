import { useContext, useState } from 'react'
// import { IdCard, Mail, Lock, Building2, CircleDollarSign } from 'lucide-react'
// import { CalendarDays } from 'lucide-react'

import { AppContext } from '../Context/AppContext'

function CreateEmp() {
    const { createEmployee } = useContext(AppContext);

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: '',
        department: '',
        salary: '',
        gender: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name] : e.target.value })
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        createEmployee(formData);
        setFormData({
            name: '',
            email: '',
            password: '',
            role: '',
            department: '',
            salary: '',
            gender: ''
        })
    }
    return (
        <div className='d-flex justify-content-center text-center mt-2'>
            <form onSubmit={ handleSubmit }>
                <h4>Create Employee Data</h4>
                <div className='border border-dark rounded m-2'>
                    <input
                        type="text"
                        name='name'
                        value={ formData.name }
                        autoComplete='off'
                        placeholder='Enter Name'
                        onChange={ handleChange }
                    />
                </div>
                <div className='border border-dark rounded m-2'>
                    <input
                        type="text"
                        name='email'
                        value={ formData.email }
                        autoComplete='off'
                        placeholder='Enter Email'
                        onChange={ handleChange }
                    />
                </div>
                <div className='border border-dark rounded m-2'>
                    <input
                        type="password"
                        name='password'
                        value={ formData.password }
                        autoComplete='off'
                        placeholder='Enter Password'
                        onChange={ handleChange }
                    />
                </div>
                <div className='border border-dark rounded m-2'>
                    <select name='role' value={ formData.role } onChange={ handleChange } className='form-data' style={{width:'190px'}} >
                        <option value="">Select Role</option>
                        <option value="Hr">Hr</option>
                        <option value="Manager">Manager</option>
                        <option value="Employee">Employee</option>
                    </select>
                </div>
                <div className='border border-dark rounded m-2'>
                    <input
                        type="text"
                        name='department'
                        value={ formData.department }
                        autoComplete='off'
                        placeholder='Enter Department'
                        onChange={ handleChange }
                    />
                </div>
                <div className='border border-dark rounded m-2'>
                    <input
                        type="text"
                        name='salary'
                        value={ formData.salary }
                        autoComplete='off'
                        placeholder='Enter Salary'
                        onChange={ handleChange }
                    />
                </div>
                <div className='border border-dark rounded m-2'>
                    <select name='gender' value={ formData.gender } onChange={ handleChange } className='form-data' style={{width:'190px'}} >
                        <option value="">Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Others</option>
                    </select>
                </div>
                
                <button type='submit' onClick={ handleSubmit } className='btn btn-success mt-3'>Create Employee Data</button>
            </form>
        </div>
    )
}

export default CreateEmp