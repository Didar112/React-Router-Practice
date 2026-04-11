import React, { useState } from 'react';
import { Navigate, useLoaderData, useNavigate } from 'react-router';

const PostDetail = () => {
    const postData = useLoaderData()
    const {title, body}=postData

    //Navigate component conditional navigating
    const [visitHome, setVisitHome] = useState(false)

   
    // usenavigate
    const navigate = useNavigate()
    const navigation=()=>{
        navigate(-1)
    }

    if(visitHome){
        return <Navigate to="/"></Navigate>
    }
    return (
        <div style={{border:"2px solid yellow",
            borderRadius: "10px",
            margin:"10px",
            padding:"20px"
        }}>
            <h3>This is post data</h3>
            <h2>{title}</h2>
            <p>{body}</p>
            <button onClick={()=>navigation(-1)}>
                Go Back
            </button>
            <button onClick={()=>setVisitHome(true)}>Go Home</button>
        </div>
    );
};

export default PostDetail;