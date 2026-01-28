import React, { useEffect, useState } from 'react';
import './UsersList.css';

const UsersList = () => {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    const userData = await response.json();
    setUsers(userData);
  };

  useEffect(() => {
    fetchUsers();
  }, [users]);

  return (
    <div className="users-container">
      <div className="users-grid">
        {users.map((user) => (
          <div key={user.id} className="user-card">
            <h3 className="user-name">{user.name}</h3>
            <p className="user-username">@{user.username}</p>
            <div className="user-info">
              <p className="user-email">
                <span className="info-label">Email:</span> {user.email}
              </p>
              <p className="user-phone">
                <span className="info-label">Phone:</span> {user.phone}
              </p>
              <p className="user-website">
                <span className="info-label">Website:</span> {user.website}
              </p>
              <div className="user-address">
                <span className="info-label">Address:</span>
                <span>{user.address.street}, {user.address.suite}</span>
                <span>{user.address.city}, {user.address.zipcode}</span>
              </div>
              <p className="user-company">
                <span className="info-label">Company:</span> {user.company.name}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UsersList;
