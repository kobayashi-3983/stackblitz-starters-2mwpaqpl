// server/controllers/kanbanController.ts
import { Request, Response } from 'express';
import * as model from '../models/kanbanModel';

export const listCards = async (req: Request, res: Response) => {
  try {
    const cards = await model.getAllCards();
    res.json(cards);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch cards' });
  }
};

export const addCard = async (req: Request, res: Response) => {
  try {
    const { title, description } = req.body;
    if (!title || typeof title !== 'string') {
      return res.status(400).json({ error: 'title is required' });
    }
    const card = await model.createCard(title, description ?? null);
    res.status(201).json(card);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create card' });
  }
};

export const putCard = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    if (!id) return res.status(400).json({ error: 'invalid id' });
    const fields = req.body;
    const updated = await model.updateCard(id, fields);
    if (!updated) return res.status(404).json({ error: 'not found or nothing to update' });
    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update card' });
  }
};

export const removeCard = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    if (!id) return res.status(400).json({ error: 'invalid id' });
    await model.deleteCard(id);
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete card' });
  }
};
