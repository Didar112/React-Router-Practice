import React, { use } from 'react';

const User2 = ({getUserData}) => {

    const UserData= use(getUserData)
    console.log(UserData)

    return (
        <div>
            <h2>This is user 2</h2>
        </div>
    );
};

export default User2;