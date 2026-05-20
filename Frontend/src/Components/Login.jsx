import { useContext } from 'react';
import { User, Lock, UserRound } from 'lucide-react'

import { AppContext } from '../Context/AppContext.jsx';

function Login() {
    const { email, password, setEmail, setPassword, handleLogin } = useContext(AppContext);
    return (
        <>
        <div className='min-vh-100 d-flex flex-column justify-content-center align-items-center text-center pb-3'>
            <div className='d-flex card justify-content-center align-items-center'>
                <div className='p-3'>
                    <h3>Employee Management System</h3>
                </div>
                <div className='card border-0 p-1 pb-3' style={{width:'275px', justifyContent:'center'}}>
                    <form onSubmit={ handleLogin }>
                        <p className='m-0 p-0'>
                            < UserRound size={30} />
                        </p>
                        <h3 className='pb-2 m-0'>
                            Login
                        </h3>
                        <div>
                            < User />
                            <input
                                type="text"
                                name='email'
                                value={ email }
                                placeholder='Enter your email'
                                autoComplete='off'
                                onChange={ (e)=>setEmail(e.target.value) }
                            />
                        </div>
                        <div>
                            < Lock />
                            <input
                                type="password"
                                name='password'
                                value={ password }
                                placeholder='Enter your password'
                                autoComplete='off'
                                onChange={ (e)=>setPassword(e.target.value) }
                            />
                        </div>
                        <button
                            className='btn btn-success'
                            type='submit'
                            onClick={ handleLogin }
                        > Login </button>
                    </form>
                </div>
            </div>
        </div>
        </>
    )
}

export default Login