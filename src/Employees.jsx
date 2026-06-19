function Employees() {
  const employees = [
    { id: 1, name: "John", department: "HR" },
    { id: 2, name: "David", department: "IT" },
    { id: 3, name: "Smith", department: "Finance" }
  ];

  return (
    <>
      <h1>Employees Page</h1>

      {employees.map((emp) => (
        <div key={emp.id}>
          <h3>{emp.name}</h3>
          <p>Department: {emp.department}</p>
          <hr />
        </div>
      ))}
    </>
  );
}

export default Employees;