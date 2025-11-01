import { useEffect, useState } from "react";
import API from "../api/axios";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isCreating, setIsCreating] = useState(false);

  const getTasks = async () => {
    setIsLoading(true);
    try {
      const res = await API.get("/tasks");
      setTasks(res.data.tasks);
    } catch (err) {
      alert("Failed to load tasks");
    } finally {
      setIsLoading(false);
    }
  };

  const createTask = async () => {
    if (!title.trim()) return alert("Title is required");
    setIsCreating(true);
    try {
      await API.post("/tasks", { title: title.trim() });
      setTitle("");
      getTasks();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to create task");
    } finally {
      setIsCreating(false);
    }
  };

  const deleteTask = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;
    
    try {
      await API.delete(`/tasks/${id}`);
      getTasks();
    } catch (err) {
      alert("Failed to delete task");
    }
  };

  const updateTaskStatus = async (id, currentStatus) => {
    const newStatus = currentStatus === "completed" ? "pending" : "completed";
    try {
      await API.patch(`/tasks/${id}`, { status: newStatus });
      getTasks();
    } catch (err) {
      alert("Failed to update task");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") createTask();
  };

  useEffect(() => {
    getTasks();
  }, []);

  const completedTasks = tasks.filter(task => task.status === "completed");
  const pendingTasks = tasks.filter(task => task.status === "pending");

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-100 p-4 sm:p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            My Tasks
          </h1>
          <p className="text-gray-600 text-lg">
            Stay organized and productive
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-4 text-sm">
            <div className="bg-white px-4 py-2 rounded-full shadow-sm border">
              <span className="text-green-600 font-semibold">{completedTasks.length}</span> Completed
            </div>
            <div className="bg-white px-4 py-2 rounded-full shadow-sm border">
              <span className="text-orange-600 font-semibold">{pendingTasks.length}</span> Pending
            </div>
            <div className="bg-white px-4 py-2 rounded-full shadow-sm border">
              <span className="text-blue-600 font-semibold">{tasks.length}</span> Total
            </div>
          </div>
        </div>

        {/* Add Task Card */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 border border-gray-100">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="What needs to be done?"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 placeholder-gray-400 text-lg"
                disabled={isCreating}
              />
            </div>
            <button
              onClick={createTask}
              disabled={!title.trim() || isCreating}
              className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none min-w-[120px]"
            >
              {isCreating ? (
                <div className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Adding...
                </div>
              ) : (
                "Add Task"
              )}
            </button>
          </div>
        </div>

        {/* Tasks Container */}
        {isLoading ? (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
          </div>
        ) : tasks.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl shadow-lg border border-gray-100">
            <div className="w-24 h-24 mx-auto mb-4 text-gray-300">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No tasks yet</h3>
            <p className="text-gray-500">Add your first task above to get started!</p>
          </div>
        ) : (
          <div className="grid gap-6">
            {/* Pending Tasks */}
            {pendingTasks.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold text-gray-700 mb-4 flex items-center">
                  <span className="w-2 h-2 bg-orange-500 rounded-full mr-2"></span>
                  Pending Tasks ({pendingTasks.length})
                </h3>
                <div className="grid gap-3">
                  {pendingTasks.map((task) => (
                    <div
                      key={task._id}
                      className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 hover:shadow-md transition-all duration-200 group"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4 flex-1">
                          <button
                            onClick={() => updateTaskStatus(task._id, task.status)}
                            className="w-6 h-6 border-2 border-gray-300 rounded-full hover:border-purple-500 transition-colors duration-200 flex items-center justify-center"
                          >
                            <div className="w-3 h-3 bg-purple-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                          </button>
                          <span className="text-gray-800 font-medium flex-1">{task.title}</span>
                        </div>
                        <button
                          onClick={() => deleteTask(task._id)}
                          className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all duration-200"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Completed Tasks */}
            {completedTasks.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold text-gray-700 mb-4 flex items-center">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                  Completed Tasks ({completedTasks.length})
                </h3>
                <div className="grid gap-3">
                  {completedTasks.map((task) => (
                    <div
                      key={task._id}
                      className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 opacity-75 group hover:opacity-100 transition-all duration-200"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4 flex-1">
                          <button
                            onClick={() => updateTaskStatus(task._id, task.status)}
                            className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white hover:bg-green-600 transition-colors duration-200"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                          </button>
                          <span className="text-gray-600 line-through flex-1">{task.title}</span>
                        </div>
                        <button
                          onClick={() => deleteTask(task._id)}
                          className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all duration-200"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}