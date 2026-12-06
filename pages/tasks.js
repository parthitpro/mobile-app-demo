import { useState, useEffect } from 'react';
import DemoShell from '../components/DemoShell';

const INITIAL_TASKS = [
  { id: 1, text: 'Design mobile dashboard', priority: 'High', done: true },
  { id: 2, text: 'Configure GitHub Actions APK build', priority: 'High', done: false },
  { id: 3, text: 'Run Playwright E2E tests', priority: 'Medium', done: false },
];

const PRIORITY_STYLE = {
  High: 'bg-red-100 text-red-700',
  Medium: 'bg-amber-100 text-amber-700',
  Low: 'bg-blue-100 text-blue-700',
};

export default function TasksPage() {
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [input, setInput] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('demo_tasks_v1');
    if (saved) setTasks(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('demo_tasks_v1', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    setTasks([{ id: Date.now(), text: input.trim(), priority, done: false }, ...tasks]);
    setInput('');
  };

  const toggleTask = (id) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const filtered = tasks.filter((t) => {
    const matchesFilter =
      filter === 'All' || (filter === 'Active' && !t.done) || (filter === 'Done' && t.done);
    const matchesSearch = t.text.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <DemoShell title="Tasks" subtitle="Smart Task Manager">
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search tasks..."
        className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />

      <div className="flex gap-1.5">
        {['All', 'Active', 'Done'].map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={`flex-1 py-1.5 rounded-lg text-xs font-semibold ${
              filter === f ? 'bg-indigo-600 text-white' : 'bg-white text-gray-600 border border-gray-200'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <form onSubmit={addTask} className="bg-white p-3 rounded-2xl border border-gray-200 space-y-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a new task..."
          className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <div className="flex items-center justify-between gap-2">
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="border border-gray-200 rounded-xl px-2.5 py-1.5 text-xs bg-gray-50"
          >
            <option value="High">High Priority</option>
            <option value="Medium">Medium Priority</option>
            <option value="Low">Low Priority</option>
          </select>
          <button
            type="submit"
            className="bg-gray-900 text-white px-4 py-1.5 rounded-xl text-xs font-semibold"
          >
            Add Task
          </button>
        </div>
      </form>

      <ul className="space-y-2">
        {filtered.map((task) => (
          <li
            key={task.id}
            className="bg-white flex items-center justify-between gap-2 p-3 rounded-xl border border-gray-200"
          >
            <button
              type="button"
              onClick={() => toggleTask(task.id)}
              className="flex items-center gap-2.5 text-left flex-1"
            >
              <span
                className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                  task.done ? 'bg-green-500 text-white' : 'border-2 border-gray-300'
                }`}
              >
                {task.done ? '✓' : ''}
              </span>
              <span className={`text-sm ${task.done ? 'line-through text-gray-400' : 'text-gray-800'}`}>
                {task.text}
              </span>
            </button>
            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${PRIORITY_STYLE[task.priority]}`}>
              {task.priority}
            </span>
            <button
              type="button"
              onClick={() => deleteTask(task.id)}
              className="text-gray-400 hover:text-red-500 text-xs px-1"
              aria-label="Delete task"
            >
              ✕
            </button>
          </li>
        ))}
      </ul>
    </DemoShell>
  );
}
