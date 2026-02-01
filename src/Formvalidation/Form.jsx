import './Form.css'

const Form = () => {
    
    // const handleSubmit =e=>{
    //     e.preventDefault();
    //     console.log(e.target.name.value);
    // }
    const handleSubmit =(formData)=>{
       console.log(formData.get("name"));
       console.log(formData.get("email"));
    }


    return (
        <div className='form'>
            <form action={handleSubmit}>
            <input type="text" name="name"/>
            <br/>
            <br/>
            <input type="email" name="email"/>
            <br/>
            <br/>
                <input type="password" name="password" />
                <br/>
                <br/>
                <input type="submit" value="submit" />
           </form>
        </div>
    );
};

export default Form;