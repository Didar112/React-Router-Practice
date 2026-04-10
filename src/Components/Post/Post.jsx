import React from 'react';
import { Link } from 'react-router';

const Post = ({post}) => {

    const {id, title, body}=post;

    return (
        <div style={{border:"2px solid yellow",
            borderRadius: "10px",
            margin:"10px",
            padding:"20px"
        }}>
            <h2>{title}</h2>
            <p>{body}</p>
            <Link to={`/posts/${id}`}>
            <button>Click to see details</button>
            </Link>
        </div>
    );
};

export default Post;