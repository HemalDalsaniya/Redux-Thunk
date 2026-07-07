// src/components/UserList.js
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers } from "./UserSlice";

const UserList = () => {
  const dispatch = useDispatch();
  const users = useSelector((state) => state.users.users);
  const status = useSelector((state) => state.users.status);
  const error = useSelector((state) => state.users.error);

  useEffect(() => {

    if (status ==="idle") {
       dispatch(fetchUsers());
    }
  }, [dispatch, status]);

  if (status === "Loading") {
    return <div>{status}</div>;
  }

  if (status === "Failed") {
    return <div>Error: {error}</div>;
  } 

  return (
    <div className="max-w-3xl mx-auto p-4 bg-gray-100 shadow-lg rounded-lg">
      <div className="mb-4 font-semibold text-2xl text-gray-800">
        <h1 className="mb-4 font-bold">Redux Toolkit Thunk Example</h1>
        <h2>Users List</h2>
      </div>
      <div className="mb-4">
        <ul className="space-y-3">
          {users.map((user) => (
            <li
              key={user.id}
              className="p-4 border border-gray-300 rounded-lg hover:bg-gray-200 transition duration-200" 
            >
              <div className="text-lg font-medium text-gray-700">
                Name: <span className="font-normal">{user.name}</span>
              </div>
              <div className="text-md font-medium text-gray-600">
                Email: <span className="font-normal">{user.email}</span>
              </div>
              <div className="text-md font-medium text-gray-600">
                City: <span className="font-normal">{user.address.city}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default UserList;
