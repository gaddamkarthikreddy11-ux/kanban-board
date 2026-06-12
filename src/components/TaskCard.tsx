import "./TaskCard.css";
import type { Task } from "../types";

interface TaskCardProps {
  task: Task;
  columnId: string;
  onDragStart: (
    taskId: number,
    sourceColumnId: string
  ) => void;
}

export default function TaskCard({
  task,
  columnId,
  onDragStart,
}: TaskCardProps) {
  return (
    <div
      className="task-card"
      draggable
      onDragStart={() =>
        onDragStart(task.id, columnId)
      }
    >
      {task.title}
    </div>
  );
}