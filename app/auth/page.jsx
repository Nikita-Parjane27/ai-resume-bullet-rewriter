import React  from "react";
import Image from "next/image";

function Login() {
    return(
        <div>
            <div>
                <Image src= {"/login.png"} alt="logo" 
                width={100} 
                height={100} />
            </div> 
        </div>
    )
}

export default Login;