import React, { use } from 'react';
import './Navbar.css'
import { Link } from 'react-router-dom';
const Laptop = ({ postData }) => {
    const post = use(postData)
    console.log(post);
    return (
        <div className='mainpost'> 
           {
            post.map(posts => <div className='post'>

                <small>{posts.title}</small>
                <Link to={`/laptop/${posts.id}`}>
                Details</Link>

            </div>)
           }
        </div>
    );
};

export default Laptop;