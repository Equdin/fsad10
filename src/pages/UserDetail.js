import React from 'react';
import { useParams } from 'react-router-dom';
import { users } from './Users';

function UserDetail() {
    const { id } = useParams();
    const user = users.find((u) => u.id === Number(id));

    if (!user) {
        return <p>User not found</p>;
    }

    return (
        <div>
            <h2>{user.name}</h2>
            <p>ID: {user.id}</p>
            <p>Course: {user.course}</p>
        </div>
    );
}

export default UserDetail;