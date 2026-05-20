import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

function NavBar() {
    return (
        <div>
            <nav className="navbar navbar-expand-lg bg-primary">
                <div className="container-fluid">
                    <Link className="navbar-brand text-white me-4">Employee MS</Link>

                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav mb-2 mb-lg-0 me-auto">
                            <li className="nav-item">
                                <Link className="nav-link active text-white" aria-current="page" to="/dashboard">Dashboard</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link text-white" to="/employee">Employee</Link>
                            </li>
                            {/* <li className="nav-item d-lg-none">
                                <Link onClick={handleLogout} className='btn btn-danger'>Logout</Link>
                            </li> */}
                        </ul>
                    </div>
                    {/* <Link onClick={handleLogout} className='btn btn-danger d-none d-lg-block'>
                        Logout
                    </Link> */}
                    
                </div>
            </nav>
        </div>
    )
}

export default NavBar