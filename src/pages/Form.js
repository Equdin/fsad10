import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { users } from './Users';

// `user` is optional: empty for "create", filled in later for "update"
function Form({ user }) {
    const navigate = useNavigate();

    const [values, setValues] = useState(user || { name: '', course: '' });
    const [error, setError] = useState('');

    // One handler for every input: the input's `name` tells us which field changed
    function handleChange(e) {
        setValues({ ...values, [e.target.name]: e.target.value });
    }

    function handleSubmit(e) {
        e.preventDefault(); // stop the browser from reloading the page

        if (!values.name.trim() || !values.course.trim()) {
            setError('Name and course are required');
            return;
        }

        const nextId = Math.max(...users.map((u) => u.id)) + 1;
        users.push({ id: nextId, name: values.name.trim(), course: values.course.trim() });

        navigate('/users'); // go back to the list
    }

    return (
        <div>
            <h1>{user ? 'Edit User' : 'Add User'}</h1>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>
                        Name:{' '}
                        <input name="name" value={values.name} onChange={handleChange} />
                    </label>
                </div>
                <div>
                    <label>
                        Course:{' '}
                        <input name="course" value={values.course} onChange={handleChange} />
                    </label>
                </div>
                {error && <p style={{ color: 'red' }}>{error}</p>}
                <button type="submit">{user ? 'Update' : 'Create'}</button>
            </form>
        </div>
    );
}

export default Form;
