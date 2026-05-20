import { useState, createContext, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import axios from 'axios';
import { toast } from 'react-toastify';

export const AppContext = createContext();

export const AppContextProvider = (props) => {
    const navigate = useNavigate();

    // User Login
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState(null);
    const [token, setToken] = useState(null);

    const handleLogin = async (e) => {
        e.preventDefault();
        const userDetails = { email, password }
        try {
            const res = await axios.post('http://localhost:4001/api/auth/login', userDetails);
            console.log(res.data);

            if (res.data.success) {
                if (res.data.token) {
                    const role_val = res.data.role;
                    const token_val = res.data.token;
                    console.log('Role =', role_val, 'Token =', token_val);
                    setRole(role_val);
                    setToken(token_val);

                    toast.success('Login Successfull')
                    setTimeout(() => {
                        navigate('/dashboard')
                    }, 500);
                } else {
                    toast.error('Wrong Email and Password.')
                }
            }
        } catch (error) {
            console.error("Some error :", error);
            toast.error('Other errors, Check console.')
        }
    }

    // Fetch Employee Data
    const [employee, setEmployee] = useState([]);

    const fetchEmployee = useCallback(async () => {
        try {
            if (role && token) {
                const res = await axios.get(`http://localhost:4001/api/auth/${role}`, {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });
                console.log(res.data.data)
                if (res.data.success) {
                    console.log(res.data.data);
                    setEmployee(res.data.data)
                } else {
                    console.warn(res.msg, res.error)
                }
            }
        } catch (error) {
            console.error("Error Fetching employee data", error)
        }
    }, [role, token]);

    // Create Employee Data
    const createEmployee = async (formData) => {
        try {
            if (role === 'Admin' && token) {
                console.log(formData)
                const res = await axios.post('http://localhost:4001/api/auth/Admin', formData, {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });
                console.log('Res =',res);
                if (res.data.success) {
                    console.log(res.data.data);
                    fetchEmployee();
                    navigate('/employee');
                } else {
                    console.warn(res.msg);
                }
            } else {
                console.warn('Role and Token data missing.');
            }
        } catch (error) {
            console.log('Error Creating Employee Data', error);
        }
    }

    // Update Employee Data
    const updateEmployee = useCallback(async (id, formData) => {
        try {
            if (role && role === 'Admin' && token) {
                const res = await axios.put(`http://localhost:4001/api/auth/Admin/${id}`, formData, {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });
                console.log(res);
                if (res.data.success) {
                    console.log(res.data.data);
                    fetchEmployee();
                } else {
                    console.warn(res.msg);
                }
            } else {
                console.warn('Role and Token data missing.');
            }
        } catch (error) {
            console.log('Error Updating Employee Data', error);
        }
    }, [role, token, fetchEmployee]);

    // Delete EMployee Data
    const deleteEmployee = useCallback(async (id) => {
        try {
            if (role === 'Admin') {
                const res = await axios.delete(`http://localhost:4001/api/auth/Admin/${id}`, {
                    headers: { Authorization: `Bearer ${token}` },
                });

                if (res.data.success) {
                    setEmployee((prev) => prev.filter((emp) => emp.id !== id));
                    console.log(res.data.data)
                } else {
                    console.warn(res.msg);
                }
            }
        } catch (error) {
            console.error("Error Deleting Employee Data:", error);
        }
    }, [role, token]);

    useEffect(()=>{
        if (role && token) {
            fetchEmployee();
        }
    }, [role, token, fetchEmployee, navigate] )

    return (
        <AppContext.Provider value={{
                email,
                setEmail,
                role,
                password,
                setPassword,
                handleLogin,
                employee,
                createEmployee,
                updateEmployee,
                deleteEmployee,
            }}>
                {props.children}
        </AppContext.Provider>
    )
}