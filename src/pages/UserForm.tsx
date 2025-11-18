
import React, { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { createUser, fetchUserById, updateUser } from "../api";

const UserForm: React.FC = () => {
  const { id } = useParams<{ id: string }>(); 
  const navigate = useNavigate();
  const isEditMode = Boolean(id); 

  // Form State
  const [formData, setFormData] = useState({ name: "", email: "", phone: "" });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isEditMode && id) {
      setLoading(true);
      fetchUserById(id).then((user) => {
        setFormData({ name: user.name, email: user.email, phone: user.phone });
        setLoading(false);
      });
    }
  }, [isEditMode, id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isEditMode && id) {
        // Update Request [cite: 10]
        await updateUser(parseInt(id), formData);
        alert("User Updated Successfully (Simulated)");
      } else {
        // Create Request [cite: 7]
        await createUser({ ...formData, website: "", company: { name: "" } });
        alert("User Created Successfully (Simulated)");
      }
      navigate("/"); // Go back home
    } catch (err) {
      alert("Operation failed" + (err instanceof Error ? err.message : String(err)));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Link to="/" className="btn btn-back">← Back</Link>
      <h2>{isEditMode ? "Edit User" : "Create New User"}</h2>
      {loading && <p>Processing...</p>}
      
      <form onSubmit={handleSubmit} style={{ maxWidth: "500px" }}>
        <div className="form-group">
          <label>Name</label>
          <input 
            type="text" 
            required 
            value={formData.name} 
            onChange={(e) => setFormData({ ...formData, name: e.target.value })} 
          />
        </div>
        <div className="form-group">
          <label>Email</label>
          <input 
            type="email" 
            required 
            value={formData.email} 
            onChange={(e) => setFormData({ ...formData, email: e.target.value })} 
          />
        </div>
        <div className="form-group">
          <label>Phone</label>
          <input 
            type="text" 
            required 
            value={formData.phone} 
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })} 
          />
        </div>
        <button type="submit" disabled={loading} className="btn btn-primary">
          {isEditMode ? "Update User" : "Create User"}
        </button>
      </form>
    </div>
  );
};

export default UserForm;