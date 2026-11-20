import React from 'react';
import { Link, Outlet } from 'react-router-dom';

export const users = [
    { id: 1, name: 'Kiran', course: 'MCA' },
    { id: 2, name: 'Anu', course: 'MCA' },
    { id: 3, name: 'Ravi', course: 'MCA' },
];

function Users() {
    return (
        <div>
            <h1>Users</h1>
            <ul>
                {users.map((u) => (
                    <li key = {u.id}>
                        <Link to = {`/users/${u.id}`}>{u.name}</Link>
                    </li>
                ))}
            </ul>
            <Outlet />
        </div>
    );
}

export default Users;