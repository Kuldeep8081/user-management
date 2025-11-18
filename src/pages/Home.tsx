
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchUsers, deleteUser } from "../api";
import type { User } from "../types";

const Home: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true); 
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchUsers()
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const handleDelete = async (id: number) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        await deleteUser(id);
        // Optimistically remove from UI
        setUsers(users.filter((user) => user.id !== id));
        alert("User deleted successfully (simulated)");
      } catch (err) {
        alert("Failed to delete user: " + (err instanceof Error ? err.message : String(err)));
      }
    }
  };

  if (loading) return <div className="loader">Loading Users...</div>;
  if (error) return <div className="error-msg">Error: {error}</div>;

  return (
    <div style={{display:"flex",flexDirection:'column',alignItems:'center'}} >
      <div className="header">
        <h1>User Management</h1>
        <Link to="/create" className="btn btn-primary">Create New User</Link>
      </div>
      
      <div className="user-grid">
        {users.map((user) => (
          <div key={user.id} className="user-card" >
            <h3>👤Name: {user.name}</h3>
            <p>📩 Email: {user.email}</p>
            <p>📞Phone: {user.phone}</p>
            <div style={{ marginTop: "15px" }}>
              {/* Links to Detailed View and Edit View  */}
              <Link to={`/user/${user.id}`} className="btn btn-primary" style={{ marginRight: "10px" }}>View</Link>
              <Link to={`/edit/${user.id}`} className="btn btn-edit">Edit</Link> 
              <button onClick={() => handleDelete(user.id)} className="btn btn-danger">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;