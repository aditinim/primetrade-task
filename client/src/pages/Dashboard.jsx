import { useEffect, useState } from "react";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";
import { MdOutlineLogout } from "react-icons/md";


const Dashboard = () => {
  const { user, logout } = useAuth();

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [search, setSearch] = useState("");

  // Fetch tasks
  const fetchTasks = async () => {
    const { data } = await API.get(`/tasks?search=${search}`);
    setTasks(data);
  };

  useEffect(() => {
    fetchTasks();
  }, [search]);

  // Create task
  const handleCreate = async (e) => {
    e.preventDefault();

    if (!title) return;

    await API.post("/tasks", { title });
    setTitle("");
    fetchTasks();
  };

  // Delete task
  const handleDelete = async (id) => {
    await API.delete(`/tasks/${id}`);
    fetchTasks();
  };

  // Toggle status
  const toggleStatus = async (task) => {
    await API.put(`/tasks/${task._id}`, {
      status: task.status === "pending" ? "completed" : "pending",
    });
    fetchTasks();
  };

  return (
    <div className="min-h-screen bg-[#1c1c1c] text-white p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">
          Welcome, {user?.name}
        </h1>
        <button
          onClick={logout}
          
          className="bg-mist-700 text-white px-4 py-2 rounded cursor-pointer"
        >
          <MdOutlineLogout />

        </button>
      </div>

      {/* Create Task */}
      <form onSubmit={handleCreate} className="flex gap-4 mb-6">
        <input
          type="text"
          placeholder="Enter task..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="flex-1  p-2 rounded bg-mist-700 focus:outline-none focus:ring-0 focus:border-transparent"
        />
        <button
          type="submit"
          className="bg-[#e76118] text-white px-4 rounded cursor-pointer"
        >
          Add
        </button>
      </form>

      {/* Search */}
      <input
        type="text"
        placeholder="Search tasks..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full  p-2 rounded mb-6 bg-mist-700 focus:outline-none focus:ring-0 focus:border-transparent"
      />

      {/* Task List */}
      <div className="space-y-3">
        {tasks.map((task) => (
          <div
            key={task._id}
            className="bg-mist-800 p-4 rounded shadow flex justify-between items-center"
          >
            <div>
              <p
                className={`font-medium ${
                  task.status === "completed"
                    ? "line-through text-gray-400"
                    : ""
                }`}
              >
                {task.title}
              </p>
              <p className="text-sm text-gray-500">
                {task.status}
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => toggleStatus(task)}
                className="bg-green-800 text-white text-sm px-3 py-1 rounded cursor-pointer"
              >
                Toggle
              </button>
              <button
                onClick={() => handleDelete(task._id)}
                className="bg-red-800 text-white text-sm px-3 py-1 rounded cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;