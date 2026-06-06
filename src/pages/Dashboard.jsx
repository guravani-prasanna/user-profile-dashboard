import React from 'react';

const mockUsers = [
  { id: 0, name: 'Alice Smith', email: 'alice@example.com', role: 'Admin' },
  { id: 1, name: 'Bob Jones', email: 'bob@example.com', role: 'User' },
  { id: 2, name: 'Charlie Brown', email: 'charlie@example.com', role: 'Editor' },
];

function Dashboard() {
  return (
    <section aria-labelledby="dashboard-heading" className="card-container">
      <h1 id="dashboard-heading" data-testid="page-heading">Dashboard</h1>
      <p>Welcome to the user profile dashboard!</p>
      
      <table data-testid="user-table">
        <caption>List of system users</caption>
        <thead>
          <tr>
            <th scope="col">Name</th>
            <th scope="col">Email</th>
            <th scope="col">Role</th>
          </tr>
        </thead>
        <tbody>
          {mockUsers.map((user, index) => (
            <tr key={user.id} data-testid={`user-row-${index}`}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default Dashboard;
