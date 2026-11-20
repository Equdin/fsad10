import React from 'react';
import { Link, Outlet } from 'react-router-dom';

function Layout() {
    return (
        <div>
            <nav>
                <Link to = "/">Home</Link> | {' '}
                <Link to = "/about">About</Link> | {' '}
                <Link to = "/contact">Contact</Link> | {' '}
                <Link to = "/users">Users</Link> | {' '}
                <Link to = "/users/new">Add User</Link>
            </nav>
            <hr />
            <Outlet />
        </div>
    );
}

export default Layout;