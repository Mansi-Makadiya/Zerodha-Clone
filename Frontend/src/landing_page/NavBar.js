import React from 'react';
import { Link } from 'react-router-dom';

function NavBar() {
    return (

        <nav
            class="navbar navbar-expand-lg border-bottom"
            style={{ backgroundColor: "#fff" }}
        >
            <div className='container p-2'>



                <Link class="navbar-brand" to="/">
                    <img
                        src='media/logo.svg'
                        style={{ width: "25%" }}
                    />
                </Link>


                <ul class="navbar-nav ms-auto mb-2 mb-lg-0">
                    <li class="nav-item">
                        <Link class="nav-link active" to="/SignUp">Signup</Link>
                    </li>
                    <li class="nav-item">
                        <Link class="nav-link active" to="/About">About</Link>
                    </li>
                    <li class="nav-item ">
                        <Link class="nav-link active" to="/Product">Product</Link>
                    </li>
                    <li class="nav-item ">
                        <Link class="nav-link active" to="/Pricing">Pricing</Link>
                    </li>
                    <li class="nav-item ">
                        <Link class="nav-link active" to="/Support">Support</Link>
                    </li>
                </ul>
            </div>
        </nav>

    );
}

export default NavBar;