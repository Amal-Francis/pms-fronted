import React, {useState, useEffect} from 'react';
import api from "../api";

function EmployeeList(){
    const[employees, setEmployees] = useState([]);
    const[payroll, setPayroll] = useState(null);

    useEffect(()=> {
        api.get("/employees").then(res => setEmployees(res.data));
    }, []);

    const loadPayroll = async (id) => {
        const res = await api.get(`/payroll/${id}`);
        setPayroll(res.data);
    };

    return(
        <div>
            <h3>Employees</h3>
            <ul>
                {employees.map(emp => (
                    <li key={emp.id}>{emp.name}
                    <button onClick={()=>loadPayroll(emp.id)}>View Payroll</button></li>

                ))}
            </ul>
            {payroll && (
                <div>
                    <h3>Payslip</h3>
                    <p>Net Salary:{payroll.net_salary}</p>
                </div>
            )}
        </div>
    )
}

export default EmployeeList;