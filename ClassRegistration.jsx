import React, { Component } from "react";
import "./Registration.css";

export default class ClassRegistration extends Component {
    constructor(props){
        super(props);
        this.state={
            name:"vamsi",
            email:"vamsi1234@gmail.com",
            password:"vamsi@1234",
            gender:"Male",
            skills:["HTML", "CSS", "JavaScript"],
            course:"Full Stack Development",
            city:"Kadapa"
        };
    }

    handleChange=(e)=>{
        let{name,value}=e.target;
        this.setState({
            [name]:value
        });
    };

    handleSkill =(e)=>{
        let {value,checked}=e.target;
        this.setState((prevState)=>({
            skills:checked
            ?[...prevState.skills,value]
            :prevState.skills.filter(
                (skill)=>skill !==value
            )
        }));
    };

    handleSubmit =(e)=>{
        e.preventDefault();

        console.log("Registration Details:");
        console.log("Name:", this.state.name);
        console.log("Email:", this.state.email);
        console.log("password:", this.state.password);
        console.log("Gender:", this.state.gender);
        console.log("Skills:", this.state.skills);
        console.log("Course:", this.state.course);
        console.log("City:", this.state.city);
    };
  render() {
    return (
      <div className="page">
        <form className="register-card"onSubmit={this.handlesubmit}>
           <h2>Registration Form</h2>
           <p className="subtittle">Create Your Account</p>

           <label>Name</label>
           <input
             type="text"
             name="name"
             placeholder="Enter your name"
             value={this.state.name}
             onChange={this.handleChange}
             required/>

             <label>Email</label>
             <input
             type="email"
             name="email"
             placeholder="Enter your email"
             value={this.state.email}
             onChange={rhis.handlechange}
             required/>

             <label>Password</label>
             <input
               type="password"
               name="password"
               placeholder="Enter password"
               value={this.state.handleChange}
               required />

               <label>Gender</label>
               <div className="options">
                {["Male","Female"].map((item)=>(
                    <label key={item}>
                        <input
                         type="radio"
                         name="gender"
                         value={item}
                         checked={this.state.gender ===item}
                         onChange={this.handleChange}/>
                         {item}
                    </label>
                ))}
               </div>

               <label>Skills</label>
               <div className="options">
                {["HTML","CSS","JavaScript"].map((skill)=>(
                <label key={skill}>
                    <input
                      type="checkbox"
                      value={skill}
                      checked={this.state.skills.includes(skill)}
                      onChange={this.handleSkills}/>
                      {skill}
                </label>
               ))}
               </div>

                <label>Course</label>
                <select
                 name="course"
                 value={this.state.course}
                 onChange={this.handleChange}>
                    <option>Java Full Stack</option>
                    <option>Python Full Stack</option>
                    <option>Frontend Development</option>
                    <option>Data Analytics</option>
                    <option>JavaScripts</option>
                 </select>

                 <label>City</label>
                 <input
                  type="text"
                  name="city"
                  placeholder="Enter your city"
                  value={this.state.city}
                  onChange={this.handlechange}
                  required/>
                  <button type="submit">Register Now</button>
        </form>
      </div>
    );
  }
}
