export interface Task {
  id: number;
  title: string;
}

export interface ColumnType {
  id: string;
  title: string;
  tasks: Task[];
}