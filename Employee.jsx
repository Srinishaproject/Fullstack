import React from "react";
import Child from "./Child.jsx";
import "./Employee.css";

function Employee() {
  return (
    <div className="employee-container">
      <h1>Company Employee Information</h1>

      <Child
        name="Arun"
        age={25}
        city="Coimbatore"
      />

      <Child
        name="Priya"
        age={23}
        city="Chennai"
      />

      <Child
        name="Kumar"
        age={28}
        city="Madurai"
      />
    </div>
  );
}

export default Employee;