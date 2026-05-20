import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify'

import './App.css'
import AppLayout from './Components/AppLayout.jsx';
import LoginPage from './pages/LoginPage.jsx';
import DashBoardPage from './pages/DashBoardPage.jsx';
import EmployeePage from './pages/EmployeePage.jsx'
import CreateEmpPage from './pages/CreateEmpPage.jsx';

import { AppContextProvider } from './Context/AppContext.jsx';

function App() {
    return (
        <BrowserRouter>
            <AppContextProvider>
                <AppLayout>
                    <Routes>
                        <Route path='/' element={ < LoginPage /> } />
                        <Route path='/dashboard' element={ < DashBoardPage /> } />
                        <Route path='/employee' element={ < EmployeePage /> } />
                        <Route path='/createEmployee' element={ < CreateEmpPage /> } />
                    </Routes>
                    <ToastContainer/>
                </AppLayout>
            </AppContextProvider>
        </BrowserRouter>
    );
}

export default App;
