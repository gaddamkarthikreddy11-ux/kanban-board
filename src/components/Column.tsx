import { useRef } from "react";
import "./Column.css";
import type { ColumnType } from "../types";
import TaskCard from "./TaskCard";

interface ColumnProps {
  column: ColumnType;
  onDragStart: (
    taskId: number,
    sourceColumnId: string
  ) => void;
  onDrop: (targetColumnId: string) => void;
  onAddTask: (
    columnId: string,
    title: string
  ) => void;
}

export default function Column({
  column,
  onDragStart,
  onDrop,
  onAddTask,
}: ColumnProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleAddTask = () => {
    const title = inputRef.current?.value.trim();

    if (!title) return;

    onAddTask(column.id, title);

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  return (
    <div
      className="column"
      onDragOver={(e) => e.preventDefault()}
      onDrop={() => onDrop(column.id)}
    >
      <h2>{column.title}</h2>

      {/* <div className="add-task">
        <input
          ref={inputRef}
          type="text"
          placeholder="Add a task"
        />

        <button onClick={handleAddTask}>
          Add
        </button>
      </div> */}

      {column.id === "todo" && (
  <div className="add-task">
    <input
      ref={inputRef}
      type="text"
      placeholder="Add a task"
    />

    <button onClick={handleAddTask}>
      Add
    </button>
  </div>
)}



      <div className="tasks">
        {column.tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            columnId={column.id}
            onDragStart={onDragStart}
          />
        ))}
      </div>
    </div>
  );
}