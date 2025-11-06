// server/models/kanbanModel.ts
import { query } from '../config/database';
import { KanbanCard } from '../../shared/types';

export const getAllCards = async (): Promise<KanbanCard[]> => {
  const res = await query('SELECT id, title, description, status, created_at, updated_at FROM kanban_cards ORDER BY id', []);
  return res.rows.map((r: any) => ({
    id: r.id,
    title: r.title,
    description: r.description,
    status: r.status,
    createdAt: r.created_at?.toISOString?.() ?? r.created_at,
    updatedAt: r.updated_at?.toISOString?.() ?? r.updated_at,
  }));
};

export const createCard = async (title: string, description: string | null, status = 'todo'): Promise<KanbanCard> => {
  const res = await query(
    'INSERT INTO kanban_cards (title, description, status) VALUES ($1, $2, $3) RETURNING id, title, description, status, created_at, updated_at',
    [title, description, status]
  );
  const r = res.rows[0];
  return {
    id: r.id,
    title: r.title,
    description: r.description,
    status: r.status,
    createdAt: r.created_at.toISOString(),
    updatedAt: r.updated_at.toISOString(),
  };
};

export const updateCard = async (id: number, fields: Partial<Pick<KanbanCard, 'title' | 'description' | 'status'>>) => {
  const sets: string[] = [];
  const values: any[] = [];
  let idx = 1;
  for (const key of Object.keys(fields)) {
    sets.push(`${key === 'title' ? 'title' : key === 'description' ? 'description' : 'status'} = $${idx}`);
    values.push((fields as any)[key]);
    idx++;
  }
  if (sets.length === 0) return null;
  values.push(id);
  const sql = `UPDATE kanban_cards SET ${sets.join(', ')}, updated_at = CURRENT_TIMESTAMP WHERE id = $${idx} RETURNING id, title, description, status, created_at, updated_at`;
  const res = await query(sql, values);
  return res.rows[0] ?? null;
};

export const deleteCard = async (id: number) => {
  await query('DELETE FROM kanban_cards WHERE id = $1', [id]);
  return { deleted: true };
};
