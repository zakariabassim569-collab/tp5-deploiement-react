import React from "react";

import {useNavigate} from 'react-router-dom';

function About (){
    const navigate = useNavigate();
    const Retour = () => {
        navigate ('/');
    };
    return(
        <div>
            <button onClick={Retour}>
                retour a l acceuil
            </button>
        </div>
    );
}
export default About;