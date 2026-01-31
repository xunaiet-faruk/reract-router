import { useLoaderData, useNavigate } from "react-router-dom";

;

const LaptopDetails = () => {
    const userDetail =useLoaderData()
    const navigate =useNavigate();
    console.log(userDetail);
    return (
        <div>
          <h1>{userDetail.title}</h1>
          <button onClick={() =>navigate(-1)}>Back</button>
        </div>
    );
};

export default LaptopDetails;