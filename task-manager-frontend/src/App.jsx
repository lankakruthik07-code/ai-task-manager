import { useState, useEffect } from 'react';

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [aiSuggestions, setAiSuggestions] = useState('');
  const [loading, setLoading] = useState(true);
  const [aiLoading, setAiLoading] = useState(false);
  const [error, setError] = useState('');

  // Fetch Tasks
  useEffect(() => {
    fetch('http://localhost:5000/tasks')
      .then((res) => {
        if (!res.ok) {
          throw new Error('Failed to fetch tasks');
        }
        return res.json();
      })
      .then((data) => {
        setTasks(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError('Unable to load tasks');
        setLoading(false);
      });
  }, []);

  // Add Task
  const handleAddTask = async (e) => {
    e.preventDefault();

    if (!title || !description) {
      alert('Please fill all fields');
      return;
    }

    const newTask = {
      title,
      description,
      status: 'pending',
    };

    try {
      const res = await fetch('http://localhost:5000/tasks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newTask),
      });

      if (!res.ok) {
        throw new Error('Failed to add task');
      }

      const data = await res.json();

      setTasks([...tasks, data]);

      setTitle('');
      setDescription('');
      setAiSuggestions('');
    } catch (err) {
      console.error(err);
      alert('Error adding task');
    }
  };

  // Delete Task
  const handleDeleteTask = async (id) => {
    try {
      const res = await fetch(`http://localhost:5000/tasks/${id}`, {
        method: 'DELETE',
      });

      if (!res.ok) {
        throw new Error('Failed to delete task');
      }

      setTasks(tasks.filter((task) => task.id !== id));
    } catch (err) {
      console.error(err);
      alert('Error deleting task');
    }
  };

  // Toggle Task Status
  const handleToggleStatus = async (task) => {
    const updatedTask = {
      ...task,
      status:
        task.status === 'completed'
          ? 'pending'
          : 'completed',
    };

    try {
      const res = await fetch(
        `http://localhost:5000/tasks/${task.id}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(updatedTask),
        }
      );

      if (!res.ok) {
        throw new Error('Failed to update task');
      }

      const data = await res.json();

      setTasks(
        tasks.map((t) =>
          t.id === task.id ? data : t
        )
      );
    } catch (err) {
      console.error(err);
      alert('Error updating task');
    }
  };

  // AI Suggestions
  const handleAISuggestions = async () => {
    if (!title) {
      alert('Enter task title first');
      return;
    }

    try {
      setAiLoading(true);

      const res = await fetch(
        'http://localhost:5000/ai/suggest-tasks',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            task: title,
          }),
        }
      );

      if (!res.ok) {
        throw new Error('AI request failed');
      }

      const data = await res.json();

      setAiSuggestions(data.result);

      setAiLoading(false);
    } catch (err) {
      console.error(err);
      setAiLoading(false);
      alert('AI suggestion failed');
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background:
          'linear-gradient(to right, #0f172a, #1e293b)',
        padding: '40px 20px',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      <div
        style={{
          maxWidth: '800px',
          margin: '0 auto',
        }}
      >
        {/* Header */}
        <div
          style={{
            textAlign: 'center',
            marginBottom: '40px',
          }}
        >
          <h1
            style={{
              color: 'white',
              fontSize: '52px',
              marginBottom: '10px',
              fontWeight: 'bold',
            }}
          >
            🚀 AI Task Management System
          </h1>

          <p
            style={{
              color: '#cbd5e1',
              fontSize: '18px',
            }}
          >
            Smart Full-Stack Task Management Application
          </p>
        </div>

        {/* Form Card */}
        <div
          style={{
            background: 'rgba(255,255,255,0.08)',
            backdropFilter: 'blur(10px)',
            padding: '30px',
            borderRadius: '20px',
            marginBottom: '30px',
            border: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          <form
            onSubmit={handleAddTask}
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '18px',
            }}
          >
            <input
              type="text"
              placeholder="Enter task title..."
              value={title}
              onChange={(e) =>
                setTitle(e.target.value)
              }
              style={{
                padding: '15px',
                borderRadius: '10px',
                border: '1px solid #334155',
                background: '#1e293b',
                color: 'white',
                fontSize: '16px',
                outline: 'none',
              }}
            />

            <textarea
              placeholder="Enter task description..."
              value={description}
              onChange={(e) =>
                setDescription(e.target.value)
              }
              style={{
                padding: '15px',
                borderRadius: '10px',
                border: '1px solid #334155',
                background: '#1e293b',
                color: 'white',
                fontSize: '16px',
                minHeight: '120px',
                resize: 'none',
                outline: 'none',
              }}
            />

            {/* Buttons */}
            <div
              style={{
                display: 'flex',
                gap: '15px',
                flexWrap: 'wrap',
              }}
            >
              <button
                type="submit"
                style={{
                  flex: 1,
                  padding: '14px',
                  background: '#2563eb',
                  color: 'white',
                  border: 'none',
                  borderRadius: '10px',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                  fontSize: '16px',
                }}
              >
                ➕ Add Task
              </button>

              <button
                type="button"
                onClick={handleAISuggestions}
                style={{
                  flex: 1,
                  padding: '14px',
                  background: '#9333ea',
                  color: 'white',
                  border: 'none',
                  borderRadius: '10px',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                  fontSize: '16px',
                }}
              >
                ✨ Generate AI Subtasks
              </button>
            </div>
          </form>

          {/* AI Suggestions */}
          {aiLoading && (
            <p
              style={{
                color: '#cbd5e1',
                marginTop: '20px',
              }}
            >
              AI is generating suggestions...
            </p>
          )}

          {aiSuggestions && (
            <div
              style={{
                marginTop: '25px',
                background: '#111827',
                padding: '20px',
                borderRadius: '12px',
                border: '1px solid #374151',
              }}
            >
              <h3
                style={{
                  color: '#a855f7',
                  marginBottom: '10px',
                }}
              >
                🤖 AI Suggestions
              </h3>

              <pre
                style={{
                  color: '#e2e8f0',
                  whiteSpace: 'pre-wrap',
                  lineHeight: '1.7',
                }}
              >
                {aiSuggestions}
              </pre>
            </div>
          )}
        </div>

        {/* Loading */}
        {loading && (
          <p
            style={{
              color: 'white',
              textAlign: 'center',
            }}
          >
            Loading tasks...
          </p>
        )}

        {/* Error */}
        {error && (
          <p
            style={{
              color: '#f87171',
              textAlign: 'center',
            }}
          >
            {error}
          </p>
        )}

        {/* Empty */}
        {!loading && tasks.length === 0 && (
          <p
            style={{
              color: '#cbd5e1',
              textAlign: 'center',
            }}
          >
            No tasks available.
          </p>
        )}

        {/* Task List */}
        <div>
          {tasks.map((task) => (
            <div
              key={task.id}
              style={{
                background: 'white',
                padding: '25px',
                borderRadius: '16px',
                marginBottom: '20px',
                boxShadow:
                  '0 10px 30px rgba(0,0,0,0.2)',
              }}
            >
              <h2
                style={{
                  color: '#111827',
                  marginBottom: '10px',
                }}
              >
                {task.title}
              </h2>

              <p
                style={{
                  color: '#4b5563',
                  marginBottom: '18px',
                  lineHeight: '1.6',
                }}
              >
                {task.description}
              </p>

              <span
                style={{
                  display: 'inline-block',
                  padding: '8px 14px',
                  borderRadius: '30px',
                  background:
                    task.status === 'completed'
                      ? '#dcfce7'
                      : '#fef3c7',
                  color:
                    task.status === 'completed'
                      ? '#166534'
                      : '#92400e',
                  fontSize: '13px',
                  fontWeight: 'bold',
                  marginBottom: '20px',
                }}
              >
                {task.status}
              </span>

              {/* Buttons */}
              <div
                style={{
                  display: 'flex',
                  gap: '12px',
                  flexWrap: 'wrap',
                }}
              >
                <button
                  onClick={() =>
                    handleToggleStatus(task)
                  }
                  style={{
                    padding: '12px 16px',
                    border: 'none',
                    borderRadius: '8px',
                    background: '#16a34a',
                    color: 'white',
                    cursor: 'pointer',
                    fontWeight: 'bold',
                  }}
                >
                  ✅ Toggle Status
                </button>

                <button
                  onClick={() =>
                    handleDeleteTask(task.id)
                  }
                  style={{
                    padding: '12px 16px',
                    border: 'none',
                    borderRadius: '8px',
                    background: '#dc2626',
                    color: 'white',
                    cursor: 'pointer',
                    fontWeight: 'bold',
                  }}
                >
                  🗑 Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div
          style={{
            textAlign: 'center',
            marginTop: '50px',
            padding: '20px',
            color: '#94a3b8',
            fontSize: '15px',
          }}
        >
          🚀 Developed using React.js, Node.js, Express & AI Integration
        </div>
      </div>
    </div>
  );
}

export default App;