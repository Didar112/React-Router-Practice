import React from 'react';
import { useLoaderData } from 'react-router';

const PostDetail = () => {
    const postData = useLoaderData()
    const {title, body}=postData
    return (
        <div style={{border:"2px solid yellow",
            borderRadius: "10px",
            margin:"10px",
            padding:"20px"
        }}>
            <h3>This is post data</h3>
            <h2>{title}</h2>
            <p>{body}</p>
        </div>
    );
};

export default PostDetail;