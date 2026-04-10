import React from 'react';
import { Link } from 'react-router';

const User = ({user}) => {
    const {id,name, username, email} = user 
    const userStyle={
        border:"2px solid green",
        borderRadius: "10px",
        marginBottom: "20px",
        padding: "10px"
    }
    return (
        <div style={userStyle}>
            <h3>{name}</h3>
            <p>{username}</p>
            <p><small>{email}</small></p>
            <Link to={`/Users/${id}`}>Show details</Link>
        </div>
    );
};

export default User;