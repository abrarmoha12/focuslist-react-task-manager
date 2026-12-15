import { useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import Stats from "./components/Stats";

export default function App() {
  const [showStats, setShowStats] = useState(true);

  return (
    <main>
      <h1>FocusList</h1>
      <TaskForm />
      <TaskList />
      <button onClick={() => setShowStats((s) => !s)}>
        {showStats ? "Hide" : "Show"} stats
      </button>
      {showStats && <Stats />}
    </main>
  );
}