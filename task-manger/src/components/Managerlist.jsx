import React, { useState } from 'react'

const Managerlist = () => {
  const [manager, setManager] = useState([]);
  const [title, setTitle] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    const Task = {
      id: Date.now(),
      title: title
    };

    setManager([...manager, Task]);
  };

  const handleDelete = (id) => {
    const Manager = manager.filter((item) => item.id !== id);
    setManager(Manager);
  };


  return (
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-6">
          <div className="manager my-1">
            <h2>Task Manager</h2>

            <form onSubmit={handleSubmit}>
              <label htmlFor=''>Title:</label>
              <input
                type="text"
                name="title"
                onChange={(e) => setTitle(e.target.value)}
              />
              <br/>
              <button type="submit">
                Add Task
              </button>
            </form>

            <ul>
              {manager.map((item) => (
                <li key={item.id}>
                  {item.title}
                  <button
                    onClick={() => handleDelete(item.id)}
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Managerlist;