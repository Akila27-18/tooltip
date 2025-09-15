import React from "react";
import UserList from "./pages/UserList";
import withDataFetching from "./hocs/withDataFetching";

// Example fetch function
const fetchUsers = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  if (!res.ok) throw new Error("Failed to fetch users");
  return res.json();
};

// Wrap UserList with data fetching HOC
const UserListWithData = withDataFetching(UserList, fetchUsers);

export default function App() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="w-full max-w-lg">
        <UserListWithData />
      </div>
    </div>
  );
}
