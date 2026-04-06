import { useEffect, useState } from "react";
import { getRoles, addRole, deleteRole } from "../api/roleApi";

export default function Role() {

  const [roles, setRoles] = useState([]);
  const [roleName, setRoleName] = useState("");
  const [description, setDescription] = useState("");

  // load roles from backend
  useEffect(() => {
    fetchRoles();
  }, []);

  const fetchRoles = async () => {
    const res = await getRoles();
    setRoles(res.data);
  };

  // add role
  const handleSubmit = async (e) => {
    e.preventDefault();

    const newRole = {
      roleName,
      description
    };

    await addRole(newRole);

    setRoleName("");
    setDescription("");

    fetchRoles();
  };

  // delete role
  const handleDelete = async (id) => {
    await deleteRole(id);
    fetchRoles();
  };

  return (
    <div className="p-6">

      <h1 className="text-2xl font-bold mb-4">
        Role Management
      </h1>

      {/* form */}
      <form onSubmit={handleSubmit} className="space-y-3 mb-6">

        <input
          type="text"
          placeholder="Role Name"
          value={roleName}
          onChange={(e) => setRoleName(e.target.value)}
          className="border p-2 w-full"
          required
        />

        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="border p-2 w-full"
          required
        />

        <button
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Add Role
        </button>

      </form>

      {/* roles table */}

      <table className="w-full border">

        <thead>
          <tr className="bg-gray-200">
            <th className="p-2 border">ID</th>
            <th className="p-2 border">Role</th>
            <th className="p-2 border">Description</th>
            <th className="p-2 border">Action</th>
          </tr>
        </thead>

        <tbody>

          {roles.map(role => (

            <tr key={role.id}>

              <td className="border p-2">
                {role.id}
              </td>

              <td className="border p-2">
                {role.roleName}
              </td>

              <td className="border p-2">
                {role.description}
              </td>

              <td className="border p-2">

                <button
                  onClick={() => handleDelete(role.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}