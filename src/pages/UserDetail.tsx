
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchUserById } from "../api";
import type { User } from "../types";

const UserDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    if (id) fetchUserById(id).then(setUser);
  }, [id]);

  if (!user) return <div className="loader">Loading...</div>;

  return (
    <div style={{ maxWidth: "600px", margin: "0 auto" }}>
      <Link to="/" className="btn btn-back">← Back to List</Link>
      <div className="user-card">
        <h1>{user.name}</h1>
        <hr />
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Phone:</strong> {user.phone}</p>
        <p><strong>Website:</strong> {user.website}</p>
        <p><strong>Company:</strong> {user.company?.name}</p>
      </div>
    </div>
  );
};

export default UserDetail;