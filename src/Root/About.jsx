import React from 'react';
import { useLoaderData } from 'react-router-dom';

const About = () => {
    const userData =useLoaderData()
    console.log(userData);
    return (
        <div>
            {
                userData.map(user =><div>
                    
                    <p>{user?.name}</p>
                    
                    </div>)
            }
        </div>
    );
};

export default About;