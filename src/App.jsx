import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

export default function App() {
  return (
    <main>
      <h1>FocusList</h1>
      <TaskForm />
      <TaskList />
    </main>
  );
}