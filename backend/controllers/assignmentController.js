import Assignment from '../models/Assignment.js';

// Only these fields can be set by the client (prevents changing the owner)
const FIELDS = ['title', 'subject', 'description', 'dueDate', 'completed'];
const pick = (body = {}) =>
  Object.fromEntries(FIELDS.filter((f) => body[f] !== undefined).map((f) => [f, body[f]]));

const missing = (res) => res.status(404).json({ message: 'Assignment not found' });

export async function list(req, res) {
  const { search, status } = req.query;
  const filter = { user: req.userId };
  if (status === 'pending') filter.completed = false;
  if (status === 'completed') filter.completed = true;
  if (typeof search === 'string' && search.trim()) {
    const safe = search.trim().slice(0, 100).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(safe, 'i');
    filter.$or = [{ title: regex }, { subject: regex }];
  }
  const [items, total, completed] = await Promise.all([
    Assignment.find(filter).sort({ completed: 1, dueDate: 1 }),
    Assignment.countDocuments({ user: req.userId }),
    Assignment.countDocuments({ user: req.userId, completed: true }),
  ]);
  res.json({ items, stats: { total, completed, pending: total - completed } });
}

export async function create(req, res) {
  const item = await Assignment.create({ ...pick(req.body), user: req.userId });
  res.status(201).json(item);
}

export async function update(req, res) {
  const item = await Assignment.findOneAndUpdate(
    { _id: req.params.id, user: req.userId },
    pick(req.body),
    { new: true, runValidators: true }
  );
  if (!item) return missing(res);
  res.json(item);
}

export async function remove(req, res) {
  const item = await Assignment.findOneAndDelete({ _id: req.params.id, user: req.userId });
  if (!item) return missing(res);
  res.status(204).end();
}
