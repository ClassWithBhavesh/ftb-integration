import React, { useState } from 'react';
import {useNavigate} from 'react-router-dom';
import axios from '../api/axios.js';

function Register() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            axios.post("/register", formData);

            navigate("/login");
        } catch (error) {
            
        }
    }



  return (
    <div>
        <form>
            <input type="text" placeholder='enter your name' name="name" onChange={handleChange} />
            <input type="email" placeholder='enter your name' name="email" onChange={handleChange} />
            <input type="password" placeholder='enter your name' name="password" onChange={handleChange} />
        </form>
    </div>
  )
}

export default Register