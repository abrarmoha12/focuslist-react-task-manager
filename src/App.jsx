
import TaskList from "./components/TaskList";

const sample = [
  { id: 1, text: "Learn JSX", done: true },
  { id: 2, text: "Practice hooks", done: false },
];

export default function App() {
  return (
    <main>
      <h1>FocusList</h1>
      <TaskList tasks={sample} onToggle={() => {}} onDelete={() => {}} />
    </main>
  );
}