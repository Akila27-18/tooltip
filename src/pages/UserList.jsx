import React from "react";

function UserList({ data }) {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Users</h2>
      <ul className="space-y-2">
        {data.map((user) => (
          <li
            key={user.id}
            className="p-3 bg-gray-100 rounded-lg shadow-sm hover:bg-gray-200"
          >
            {user.name} — <span className="text-gray-600">{user.email}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserList;
