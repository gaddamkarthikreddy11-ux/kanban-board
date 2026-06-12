import { useRef, useState } from "react";
import Column from "./Column";
import "./KanbanBoard.css";
import type { ColumnType } from "../types";

const initialColumns: ColumnType[] = [
  {
    id: "todo",
    title: "To Do",
    tasks: [
      { id: 1, title: "Design UI" },
      { id: 2, title: "Create Components" },
    ],
  },
  {
    id: "progress",
    title: "In Progress",
    tasks: [
      { id: 3, title: "Setup TypeScript" },
    ],
  },
  {
    id: "done",
    title: "Done",
    tasks: [
      { id: 4, title: "Create Project" },
    ],
  },
];

export default function KanbanBoard() {
  const [columns, setColumns] =
    useState<ColumnType[]>(initialColumns);

  const draggedTaskRef = useRef<{
    taskId: number;
    sourceColumnId: string;
  } | null>(null);

  const handleDragStart = (
    taskId: number,
    sourceColumnId: string
  ) => {
    draggedTaskRef.current = {
      taskId,
      sourceColumnId,
    };
  };

  const handleDrop = (targetColumnId: string) => {
    if (!draggedTaskRef.current) return;

    const { taskId, sourceColumnId } =
      draggedTaskRef.current;

    const workflow = [
      "todo",
      "progress",
      "done",
    ];
    
    const sourceIndex = workflow.indexOf(sourceColumnId);
    const targetIndex = workflow.indexOf(targetColumnId); 

    if(targetIndex !== sourceIndex + 1) {
      draggedTaskRef.current = null;
      return;
    }
    const updatedColumns = [...columns];

    const sourceColumn = updatedColumns.find(
      (column) => column.id === sourceColumnId
    );

    const targetColumn = updatedColumns.find(
      (column) => column.id === targetColumnId
    );

    
    if (!sourceColumn || !targetColumn) return;

    const taskIndex = sourceColumn.tasks.findIndex(
      (task) => task.id === taskId
    );

    if (taskIndex === -1) return;

    const [movedTask] = sourceColumn.tasks.splice(
      taskIndex,
      1
    );

    targetColumn.tasks.push(movedTask);

    setColumns(updatedColumns);

    draggedTaskRef.current = null;
  };

  const addTask = (
  columnId: string,
  title: string
) => {
  setColumns((prevColumns) =>
    prevColumns.map((column) => {
      if (column.id === columnId) {
        return {
          ...column,
          tasks: [
            ...column.tasks,
            {
              id: Date.now(),
              title,
            },
          ],
        };
      }

      return column;
    })
  );
};
   
  
  return (
    <div className="board">
      {columns.map((column) => (
        <Column
          key={column.id}
          column={column}
          onDragStart={handleDragStart}
          onDrop={handleDrop}
          onAddTask={addTask}
        />
      ))}
    </div>
  );
}