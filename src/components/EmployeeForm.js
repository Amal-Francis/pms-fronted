import { useState } from "react";
import api from "../api";

function EmployeeForm(){
    const [employee, setEmployee] = 
    useState({
        name: "",
        email: "",
        designation: "",
        basic_salary: ""
    });

    const submit = async(e) =>{
        e.preventDefault();
        await api.post("/employees", employee);
        alert("Employee Added");
    };

    return (
        <form onSubmit={submit}>
            <input placeholder="Name" 
            onChange={e=>setEmployee({...employee, name:e.target.value})} />
            <input placeholder="Email" 
            onChange={e=>setEmployee({...employee, email:e.target.value})} />
            <input placeholder="Designation" 
            onChange={e=>setEmployee({...employee, designation:e.target.value})} />
            <input placeholder="Basic Salary" 
            onChange={e=>setEmployee({...employee, basic_salary:e.target.value})} />
            <button>Add Employee</button>
        </form>
    )
}

export default EmployeeForm;

