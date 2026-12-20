import React, { useState } from "react";
import "./Registration.css";

export default function FunctionalRegistration() {
    let [formData, setFormData]=useState({
        name:"vamsi",
        email:"vamsi123@gmail.com",
        password:"vamsi@1234",
        gender:"Male",
        skills:["HTML","CSS","JavaScript"],
        course:"Full Stack Development",
        city:"Kadapa" 
    });

    let handleChange=(e)=>{
        let{name,value}=e.target;
        setFormData({
            ...formData,
            [name]:value
        });
    };

    let handleSkills=(e)=>{
        let {value, checked}=e.target;
        setFormData((prev)=>({
            ...prev,
            skills:checked
            ?[...prev.skills,value]
            :prev.skills.filter((skill)=>skill !==value)
        }));
    };

    let handleSubmit=(e)=>{
        e.preventDefault();

        console.log(" Registration Details:");
        console.log("Name:", formData.name);
        console.log("Email:", formData.email);
        console.log("password:", formData.password);
        console.log("Gender:", formData.gender);
        console.log("Skills:", formData.skills);
        console.log("Course:", formData.course);
        console.log("City:", formData.city);
    };
    
  return (
    <div className="page">
      <form className="register-card" onSubmit={handleSubmit}>
        <h2>Registration Form</h2>
        <p className="subtitle">Create Your account</p>
         <label>Name</label>
         <input
          type="text"
          name="name"
          placeholder="Enter your name"
          value={formData.name}
          onChange={handleChange}
          requried/>

          <label>Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required/>

        <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="Enter password"
            value={formData.password}
            onChange={handleChange}
            required/>

         <label>Gender</label>
         <div className="options">
            {["Male","Female"].map((item)=>(
                <label key={item}>
          <input
            type="radio"
            name="gender"
            value={item}
            checked={formData.gender ===item}
            onChange={handleChange}
            />
            {item}
            </label>
            ))}
            </div>   
            
            <label>Skills</label>
            <div classname="options">
              {["HTML","CSS","Javascript"].map((skill)=>(
                <label key={skill}>
                  <input 
                  type="checkbox"
                  value={skill}
                  checked={formData.skills.includes(skill)}
                  onchange={handleSkills}/>
                  {skill}
                </label>
              ))}
            </div>

            <label>Course</label>
            <select
             name="course"
             value={formData.course}
             onChange={handleChange}>     
          <option>Java Full Stack</option>
          <option>Python Full Stack</option>
          <option>Frontend Development</option>
          <option>Data Analytics</option>
          <option>JavaScript</option>
             </select>

             <label>City</label>
             <input
             type="text"
             name="city"
             placeholder="Enter your city"
             value={formData.city}
             onChange={handleChange}
             required/>
             <button type="submit">Register Now</button>
      </form>
    </div>
  );
}
