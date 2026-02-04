import React from 'react'
import { Link ,useNavigate} from 'react-router'

function Navbar() {
    const navigate = useNavigate()

    const logout =()=>{
        navigate('/')
    }
  return (
     <nav className="navbar navbar-expand-lg bg-primary" data-bs-theme="dark">
            <div className="container-fluid">
                <Link className="navbar-brand" to="/home/food-list">App</Link>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav">
                          <li className="nav-item">
                            <Link className="nav-link" to="/home/food-list">Food</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/home/cart">Cart</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/home/orders">Orders</Link>
                        </li>
                       <li className='nav-item'>
                        <Link className='nav-link' to="/home/profile">Profile</Link>
                        </li>
                        <li className="nav-item">
                             <button className='nav-link' onClick={logout}></button>
                        </li>
                        
                         
                    </ul>
                </div>
            </div>
        </nav>

  )
}

export default Navbar