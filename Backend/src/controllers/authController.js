import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

import Employee from "../models/usersModel.js";

dotenv.config();

const JWT_SECRET_KEY = process.env.JWT_SECRET_KEY;

export async function login(req, res) {
    const { email, password } = req.body;
    
    try {
        if (!email || !password) {
            return res.status(400).json({ msg: "Email and Password are required." });
        }

        let emp = await Employee.findOne({ email })

        if (!emp ) {
            res.status(400).json({
                success: false,
                msg: "Invalid Credentials."
            })
        }

        const isMatch = await bcrypt.compare(password, emp.password);
        if (!isMatch) {
            return res.status(400).json({
                success: false,
                msg: "Invalid Credentials."
            });
        }

        const payload = {
            emp: { id: emp.id, role: emp.role }
        };

        const token = jwt.sign( payload, JWT_SECRET_KEY, { expiresIn: '1d' });
        
        res.status(200).json({ 
            success : true,
            token: token,
            role: emp.role,
            msg: "Successfully logged in."
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server Error.");
    }
};

export async function register(req, res) {
    const { id, name, email, password, role, department, salary, gender, joiningDate } = req.body;
    
    try {
        if (!id || !name || !email || !password || !role || !department || !salary || !gender || !joiningDate) {
            return res.status(400).json({ 
                success: false,
                msg: "Name, Email, Password, and Role are required." });
        }

        let existingEmployee = await Employee.findOne({ email })
        if (existingEmployee) {
            return res.status(400).json({
                success: false,
                msg: "User with this email already existing."})
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const newAdmin = new Employee({
            id,
            name,
            email,
            password: hashedPassword,
            role,
            department,
            salary,
            gender,
            joiningDate
        });
        const savedAdmin = await newAdmin.save();
        return res.status(201).json({
            success: true,
            message: "Admin created successfully",
            data: {
                id: savedAdmin.id,
                name: savedAdmin.name,
                email: savedAdmin.email,
                role: savedAdmin.role,
                department: savedAdmin.department,
                salary: savedAdmin.salary,
                gender: savedAdmin.gender,
                joiningDate: savedAdmin.joiningDate
            }
        });
    } catch (error) {
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map(val => val.message);
            return res.status(400).json({ 
                success: false, 
                message: messages.join(', ') 
            });
        }
        
        if (error.code === 11000) { // Duplicate key error
            return res.status(400).json({
                success: false,
                message: "Email already exists."
            });
        }

        console.error(error.message);
        return res.status(500).json({ 
            success: false, 
            message: 'Server error while registering employee.' 
        });
    }
};

export async function getEmployeesData(req, res) {
    try {
        const emp = await Employee.find({ role: { $ne: 'Admin' }  }).select(['id', 'name', 'email', 'role', 'department', 'salary', 'gender', 'joiningDate']);
        return res.status(200).json({
            success: true,
            count: emp.length,
            data: emp
        });
    } catch (error) {
        console.error(error.message);
        return res.status(500).json({
            success: false,
            message: "Server Error: Error in fetching employees",
            error: error.message
        });
    }
}

export async function createEmployeeData(req, res) {
    try {
        const { name, email, password, role, department, salary, gender } = req.body;

        if ( !name || !email || !password || !role || !department || !salary || !gender ) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields: name, email, password, role, department, salary, gender"
            });
        }

        const existingEmployee = await Employee.findOne({ email });
        if (existingEmployee) {
            return res.status(400).json({
                success: false,
                message: `Employee with this email: '${ email }' already exists`
            });
        }

        async function generateUnique6DigitId() {
            let newId;
            let exists = true;
            while (exists) {
                newId = Math.floor(100000 + Math.random() * 900000);
                exists = await Employee.findOne({ id: newId });
            }
            return newId;
        }

        const id = await generateUnique6DigitId();

        const hashedPassword = await bcrypt.hash(password, 10); 

        const newEmployee = new Employee({
            id,
            name,
            email,
            password: hashedPassword,
            role,
            department,
            salary,
            gender
        });
        const emp = await newEmployee.save();
        return res.status(201).json({
            success: true,
            message: "Employee created successfully",
            data: {
                id: emp.id,
                name: emp.name,
                email: emp.email,
                role: emp.role,
                department: emp.department,
                salary: emp.salary,
                gender: emp.gender,
                joiningDate: emp.joiningDate
            }
        });
    } catch (error) {
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map(val => val.message);
            return res.status(400).json({ success: false, message: messages.join(', ') });
        }
        
        console.error(error);
        return res.status(500).json({ 
            success: false, 
            message: 'Server error while creating employee.' 
        });
    }
}

export async function updateEmployeeData(req, res) {
    try {
        const { id } = req.params;
        const numId = Number(id);

        const { name, email, role, department, salary } = req.body;

        const updateFields = {};
        if (name !== undefined) updateFields.name = name;
        if (email !== undefined) updateFields.email = email;
        if (role !== undefined) updateFields.role = role;
        if (department !== undefined) updateFields.department = department;
        if (salary !== undefined) updateFields.salary = salary;

        const emp = await Employee.findOneAndUpdate(
            { id: numId },
            updateFields,
            { new: true, runValidators: true }
        );

        if (!emp) {
            return res.status(404).json({
                success: false,
                message: `Employee with id ${ numId } not found`
            })
        };

        return res.status(200).json({
            success: true,
            message: "Employee updated successfully",
            data: {
                id: emp.id,
                name: emp.name,
                email: emp.email,
                role: emp.role,
                department: emp.department,
                salary: emp.salary,
                gender: emp.gender,
                joiningDate: emp.joiningDate
            }
        });
    } catch (error) {
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map(val => val.message);
            return res.status(400).json({ success: false, message: messages.join(', ') });
        }
        
        console.error(error);
        return res.status(500).json({
            success: false,
            message: 'Server error while updating employee.'
        });
    }
}

export async function deleteEmployeeData(req, res) {
    try {
        const { id } = req.params;
        const numId = Number(id);

        const emp = await Employee.findOneAndDelete({ id: numId });

        if (!emp) {
            return res.status(404).json({
                success: false,
                message: `Employee with emp_id ${ id } not found`
            });
        }

        return res.status(200).json({
            success: true,
            message: "Employee deleted successfully",
            data: {
                id: emp.id,
                name: emp.name,
                email: emp.email,
                role: emp.role,
                department: emp.department,
                salary: emp.salary,
                gender: emp.gender,
                joiningDate: emp.joiningDate
            }
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: 'Server error while deleting employee.'
        });
    }
};