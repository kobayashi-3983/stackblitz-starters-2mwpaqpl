// shared/types.ts
export type KanbanStatus = 'todo' | 'in-progress' | 'done';

export interface KanbanCard {
  id: number;
  title: string;
  description?: string;
  status: KanbanStatus;
  createdAt: string; // ISO string
  updatedAt: string; // ISO string
}
