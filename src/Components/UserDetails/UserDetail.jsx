import React from 'react';
import { useLoaderData } from 'react-router';

const UserDetail = () => {
    
    const data=useLoaderData();
    const {name, email}=data

    return (
        <div>
            <h3>User Details here: </h3>
            <h2>Name : {name}</h2>
            <p>email: {email}</p>
        </div>
    );
};

export default UserDetail;