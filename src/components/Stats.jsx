import { useEffect, useState } from "react";
import { useTasks } from "../context/TaskContext";

export default function Stats() {
  const { tasks } = useTasks();
  const [seconds, setSeconds] = useState(0);
  const remaining = tasks.filter((t) => !t.done).length;

  // Effect 1: runs whenever `remaining` changes
  useEffect(() => {
    document.title = `(${remaining}) FocusList`;
  }, [remaining]);

  // Effect 2: runs once on mount, cleans up on unmount
  useEffect(() => {
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <p>
      {remaining} remaining · session: {seconds}s
    </p>
  );
}