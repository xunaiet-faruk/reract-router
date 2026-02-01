import { useState } from 'react';
import './Form.css'

const Form = () => {
    
    const [password,setPassword] =useState("")

    // const handleSubmit =(formData)=>{
    //    console.log(formData.get("name"));
    //    console.log(formData.get("email"));
    // }
    const handleSubmit =e=>{
        e.preventDefault();
        console.log(e.target.name.value);
    }

    const handleChange =e=>{
        console.log(e.target.value);
    }


    return (
        <div className='form'>
            <form onSubmit={handleSubmit}>
            <input type="text" name="name"/>
            <br/>
            <br/>
            <input type="email" name="email"/>
            <br/>
            <br/>
                <input type="password" onChange={handleChange} defaultValue={password} name="password" />
                <br/>
                <br/>
                <input type="submit" value="submit" />
           </form>
        </div>
    );
};

export default Form;