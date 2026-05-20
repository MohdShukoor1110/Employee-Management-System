import express from 'express';

import verifyToken from '../middlewares/authMiddleware.js';

import { login, register } from '../controllers/authController.js';
import authorizeRoles from '../middlewares/userAuthRoleMiddleware.js';
import { getEmployeesData, createEmployeeData, updateEmployeeData, deleteEmployeeData } from '../controllers/authController.js';

const router = express.Router();

router.post('/login', login);
router.post('/register', register);

// Can access Admin
router.get('/Admin', verifyToken, authorizeRoles('Admin'), getEmployeesData);
router.post('/Admin', verifyToken, authorizeRoles('Admin'), createEmployeeData);
router.put('/Admin/:id', verifyToken, authorizeRoles('Admin'), updateEmployeeData);
router.delete('/Admin/:id', verifyToken, authorizeRoles('Admin'), deleteEmployeeData);

// Can access Admin and Hr
router.get('/Hr', verifyToken, authorizeRoles('Admin', 'Hr'), getEmployeesData);

// Can access Admin, Hr, Manager
router.get('/Manager', verifyToken, authorizeRoles('Admin', 'Hr', 'Manager'), getEmployeesData); 

// Can access Admin, Hr, Manager and User
router.get('/Employee', verifyToken, authorizeRoles('Admin', 'Hr', 'Manager', 'Employee'), getEmployeesData);

export default router;