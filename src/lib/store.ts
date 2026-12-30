import fs from 'fs';
import path from 'path';
import { randomUUID } from 'crypto';
import {
  TASK_STATUSES as STATUSES,
  type Attachment,
  type Board,
  type Comment,
  type CreateTaskInput,
  type Task,
  type TaskPriority,
  type TaskStatus,
  type UpdateTaskInput,
} from './task-types';

export {
  ASSIGNEES,
  TASK_PRIORITIES,
  TASK_STATUSES,
} from './task-types';
export type {
  Attachment,
  Board,
  Comment,
  CreateTaskInput,
  Task,
  TaskPriority,
  TaskStatus,
  UpdateTaskInput,
} from './task-types';

export interface DatabaseShape {
  boards: Board[];
  tasks: Task[];
  comments: Comment[];
  attachments: Attachment[];
}

const DATA_DIR = process.env.TASKORA_DATA_DIR || path.join(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'taskora.json');
export const UPLOAD_DIR = path.join(DATA_DIR, 'uploads');

const DEFAULT_ASSIGNEE = 'Dev Bera';

function dateFromToday(offsetDays: number): string {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

function seed(): DatabaseShape {
  const now = new Date().toISOString();
  return {
    boards: [
      {
        id: 'board-personal',
        name: 'Personal',
        color: '#7b68ee',
        order: 0,
        createdAt: now,
      },
      {
        id: 'board-work',
        name: 'Work',
        color: '#0091ff',
        order: 1,
        createdAt: now,
      },
      {
        id: 'board-study',
        name: 'Study',
        color: '#fd9a46',
        order: 2,
        createdAt: now,
      },
    ],
    tasks: [
      {
        id: 'task-1',
        title: 'Ship Taskora landing page',
        description: 'Finish the hero section, polish the app preview, and publish.',
        priority: 'urgent',
        dueDate: dateFromToday(2),
        status: 'in-progress',
        order: 0,
        boardId: 'board-work',
        assignee: 'Maya Chen',
        createdAt: now,
      },
      {
        id: 'task-2',
        title: 'Write launch announcement',
        description: 'Draft the email and social copy for launch day.',
        priority: 'high',
        dueDate: dateFromToday(-1),
        status: 'in-progress',
        order: 1,
        boardId: 'board-work',
        assignee: 'Priya Shah',
        createdAt: now,
      },
      {
        id: 'task-3',
        title: 'Review onboarding flow',
        description: 'Find drop-off points in the first-run experience.',
        priority: 'high',
        dueDate: dateFromToday(6),
        status: 'backlog',
        order: 0,
        boardId: 'board-work',
        assignee: 'Dev Bera',
        createdAt: now,
      },
      {
        id: 'task-4',
        title: 'Draft Q1 roadmap',
        description: 'Outline goals and milestones for the next quarter.',
        priority: 'medium',
        dueDate: dateFromToday(12),
        status: 'backlog',
        order: 1,
        boardId: 'board-work',
        assignee: 'Alex Morgan',
        createdAt: now,
      },
      {
        id: 'task-5',
        title: 'Set up weekly sync notes',
        description: 'Share the agenda template with the team.',
        priority: 'medium',
        dueDate: dateFromToday(-2),
        status: 'done',
        order: 0,
        boardId: 'board-work',
        assignee: 'Dev Bera',
        createdAt: now,
      },
      {
        id: 'task-6',
        title: 'Approve launch scope',
        description: 'Confirm the must-have list with stakeholders.',
        priority: 'low',
        dueDate: dateFromToday(-4),
        status: 'done',
        order: 1,
        boardId: 'board-work',
        assignee: 'Alex Morgan',
        createdAt: now,
      },
      {
        id: 'task-7',
        title: 'Plan weekend trip',
        description: 'Book transport, compare stays, and pick a trail.',
        priority: 'medium',
        dueDate: dateFromToday(3),
        status: 'in-progress',
        order: 0,
        boardId: 'board-personal',
        assignee: 'Dev Bera',
        createdAt: now,
      },
      {
        id: 'task-8',
        title: 'Book dentist appointment',
        description: 'Schedule the six-month check-up.',
        priority: 'low',
        dueDate: dateFromToday(9),
        status: 'backlog',
        order: 0,
        boardId: 'board-personal',
        assignee: 'Dev Bera',
        createdAt: now,
      },
      {
        id: 'task-9',
        title: 'Set up Taskora workspace',
        description: 'Create spaces, invite the team, and import tasks.',
        priority: 'high',
        dueDate: dateFromToday(-1),
        status: 'done',
        order: 0,
        boardId: 'board-personal',
        assignee: 'Dev Bera',
        createdAt: now,
      },
      {
        id: 'task-10',
        title: 'Create grocery list',
        description: 'Fruit, vegetables, coffee.',
        priority: 'low',
        dueDate: dateFromToday(-3),
        status: 'done',
        order: 1,
        boardId: 'board-personal',
        assignee: 'Dev Bera',
        createdAt: now,
      },
      {
        id: 'task-11',
        title: 'Read Next.js 16 docs',
        description: 'Review App Router changes and new caching behaviour.',
        priority: 'medium',
        dueDate: dateFromToday(5),
        status: 'in-progress',
        order: 0,
        boardId: 'board-study',
        assignee: 'Dev Bera',
        createdAt: now,
      },
      {
        id: 'task-12',
        title: 'Practice system design mock',
        description: '45-minute mock focused on real-time collaboration.',
        priority: 'urgent',
        dueDate: dateFromToday(1),
        status: 'backlog',
        order: 0,
        boardId: 'board-study',
        assignee: 'Priya Shah',
        createdAt: now,
      },
      {
        id: 'task-13',
        title: 'Finish TypeScript patterns course',
        description: 'Modules 4–6: generics, narrowing, and schema validation.',
        priority: 'high',
        dueDate: dateFromToday(8),
        status: 'backlog',
        order: 1,
        boardId: 'board-study',
        assignee: 'Dev Bera',
        createdAt: now,
      },
      {
        id: 'task-14',
        title: 'Summarize design systems article',
        description: 'Capture reusable tokens and component guidelines.',
        priority: 'low',
        dueDate: dateFromToday(-5),
        status: 'done',
        order: 0,
        boardId: 'board-study',
        assignee: 'Maya Chen',
        createdAt: now,
      },
    ],
    comments: [
      {
        id: 'comment-1',
        taskId: 'task-1',
        text: 'Hero preview is looking sharp — ready to ship it.',
        user: 'Maya Chen',
        createdAt: now,
      },
      {
        id: 'comment-2',
        taskId: 'task-1',
        text: 'Polishing the mobile layout now.',
        user: 'Dev Bera',
        createdAt: now,
      },
      {
        id: 'comment-3',
        taskId: 'task-2',
        text: 'Draft is in the launch doc, ready for review.',
        user: 'Priya Shah',
        createdAt: now,
      },
      {
        id: 'comment-4',
        taskId: 'task-7',
        text: 'Found a cabin near the lake for Saturday.',
        user: 'Dev Bera',
        createdAt: now,
      },
      {
        id: 'comment-5',
        taskId: 'task-12',
        text: 'Thursday 4pm works for the mock.',
        user: 'Priya Shah',
        createdAt: now,
      },
    ],
    attachments: [],
  };
}

function normalizeTask(task: Task): Task {
  return {
    ...task,
    description: typeof task.description === 'string' ? task.description : '',
    assignee:
      typeof task.assignee === 'string' && task.assignee.trim()
        ? task.assignee
        : DEFAULT_ASSIGNEE,
  };
}

function getDb(): DatabaseShape {
  try {
    if (fs.existsSync(DB_FILE)) {
      const raw = fs.readFileSync(DB_FILE, 'utf8');
      const parsed = JSON.parse(raw) as Partial<DatabaseShape>;
      return {
        boards: Array.isArray(parsed.boards) ? parsed.boards : [],
        tasks: Array.isArray(parsed.tasks)
          ? parsed.tasks.map(normalizeTask)
          : [],
        comments: Array.isArray(parsed.comments) ? parsed.comments : [],
        attachments: Array.isArray(parsed.attachments) ? parsed.attachments : [],
      };
    }
  } catch {
    // Corrupt data file: fall through and reseed.
  }
  const seeded = seed();
  writeDb(seeded);
  return seeded;
}

function writeDb(db: DatabaseShape): void {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const tmpFile = `${DB_FILE}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(db, null, 2), 'utf8');
  fs.renameSync(tmpFile, DB_FILE);
}

function nextOrderInGroup(db: DatabaseShape, boardId: string | null, status: TaskStatus): number {
  const group = db.tasks.filter(
    (t) => t.boardId === boardId && t.status === status
  );
  return group.reduce((max, t) => Math.max(max, t.order), -1) + 1;
}

function compactGroup(db: DatabaseShape, boardId: string | null, status: TaskStatus): void {
  const group = db.tasks
    .filter((t) => t.boardId === boardId && t.status === status)
    .sort((a, b) => a.order - b.order || (a.createdAt ?? '').localeCompare(b.createdAt ?? ''));
  group.forEach((task, index) => {
    task.order = index;
  });
}

// ---------- Boards ----------

export function listBoards(): Board[] {
  const db = getDb();
  const counts = new Map<string, number>();
  for (const task of db.tasks) {
    if (task.boardId) counts.set(task.boardId, (counts.get(task.boardId) ?? 0) + 1);
  }
  return db.boards
    .slice()
    .sort((a, b) => a.order - b.order)
    .map((board) => ({ ...board, taskCount: counts.get(board.id) ?? 0 }));
}

export function getBoard(id: string): Board | null {
  return getDb().boards.find((b) => b.id === id) ?? null;
}

export function createBoard(input: { name: string; color?: string }): Board {
  const db = getDb();
  const board: Board = {
    id: randomUUID(),
    name: input.name,
    color: input.color || '#7b68ee',
    order: db.boards.length,
    createdAt: new Date().toISOString(),
  };
  db.boards.push(board);
  writeDb(db);
  return board;
}

export function updateBoard(
  id: string,
  patch: { name?: string; color?: string }
): Board | null {
  const db = getDb();
  const board = db.boards.find((b) => b.id === id);
  if (!board) return null;
  if (patch.name !== undefined) board.name = patch.name;
  if (patch.color !== undefined) board.color = patch.color;
  writeDb(db);
  return board;
}

export function deleteBoard(id: string): boolean {
  const db = getDb();
  const exists = db.boards.some((b) => b.id === id);
  if (!exists) return false;
  db.boards = db.boards.filter((b) => b.id !== id);
  db.boards.forEach((board, index) => {
    board.order = index;
  });
  // Unassign tasks from the deleted board instead of deleting them.
  db.tasks.forEach((task) => {
    if (task.boardId === id) task.boardId = null;
  });
  writeDb(db);
  return true;
}

// ---------- Tasks ----------

export interface ListTasksOptions {
  boardId?: string | null;
  priority?: TaskPriority | null;
  status?: TaskStatus | null;
  page?: number;
  limit?: number;
}

export function listTasks(options: ListTasksOptions = {}) {
  const db = getDb();
  let tasks = db.tasks.slice();

  if (options.boardId) {
    tasks = tasks.filter((t) => t.boardId === options.boardId);
  }
  if (options.priority) {
    tasks = tasks.filter((t) => t.priority === options.priority);
  }
  if (options.status) {
    tasks = tasks.filter((t) => t.status === options.status);
  }

  tasks.sort((a, b) => a.order - b.order || (a.createdAt ?? '').localeCompare(b.createdAt ?? ''));

  const total = tasks.length;
  const page = Math.max(1, options.page ?? 1);
  const limit = Math.min(100, Math.max(1, options.limit ?? 20));
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const paged = tasks.slice((page - 1) * limit, (page - 1) * limit + limit);

  const commentCounts = new Map<string, number>();
  for (const comment of db.comments) {
    commentCounts.set(comment.taskId, (commentCounts.get(comment.taskId) ?? 0) + 1);
  }
  const attachmentCounts = new Map<string, number>();
  for (const attachment of db.attachments) {
    attachmentCounts.set(
      attachment.taskId,
      (attachmentCounts.get(attachment.taskId) ?? 0) + 1
    );
  }

  const enriched: Task[] = paged.map((task) => ({
    ...task,
    commentCount: commentCounts.get(task.id) ?? 0,
    attachmentCount: attachmentCounts.get(task.id) ?? 0,
  }));

  return { tasks: enriched, total, page, totalPages };
}

export function getTask(id: string): Task | null {
  return getDb().tasks.find((t) => t.id === id) ?? null;
}

export function createTask(input: CreateTaskInput): Task {
  const db = getDb();
  const status = input.status ?? 'backlog';
  const boardId = input.boardId ?? null;
  const task: Task = {
    id: randomUUID(),
    title: input.title,
    description: input.description ?? '',
    priority: input.priority ?? 'low',
    dueDate: input.dueDate ?? null,
    status,
    order: nextOrderInGroup(db, boardId, status),
    boardId,
    assignee: input.assignee?.trim() || DEFAULT_ASSIGNEE,
    createdAt: new Date().toISOString(),
  };
  db.tasks.push(task);
  writeDb(db);
  return task;
}

export function updateTask(id: string, patch: UpdateTaskInput): Task | null {
  const db = getDb();
  const task = db.tasks.find((t) => t.id === id);
  if (!task) return null;

  const previousStatus = task.status;
  const previousBoard = task.boardId;

  if (patch.title !== undefined) task.title = patch.title;
  if (patch.description !== undefined) task.description = patch.description;
  if (patch.priority !== undefined) task.priority = patch.priority;
  if (patch.dueDate !== undefined) task.dueDate = patch.dueDate;
  if (patch.boardId !== undefined) task.boardId = patch.boardId;
  if (patch.status !== undefined) task.status = patch.status;
  if (patch.assignee !== undefined) task.assignee = patch.assignee;

  const moved = task.status !== previousStatus || task.boardId !== previousBoard;

  if (patch.order !== undefined) {
    task.order = patch.order;
  } else if (moved) {
    task.order = nextOrderInGroup(db, task.boardId, task.status);
  }

  compactGroup(db, previousBoard, previousStatus);
  if (moved) compactGroup(db, task.boardId, task.status);

  writeDb(db);
  return task;
}

export function deleteTask(id: string): boolean {
  const db = getDb();
  const task = db.tasks.find((t) => t.id === id);
  if (!task) return false;

  const attachments = db.attachments.filter((a) => a.taskId === id);
  for (const attachment of attachments) {
    try {
      const filePath = path.join(UPLOAD_DIR, attachment.storedName ?? '');
      if (attachment.storedName && fs.existsSync(filePath)) fs.unlinkSync(filePath);
    } catch {
      // Ignore file cleanup errors.
    }
  }

  db.tasks = db.tasks.filter((t) => t.id !== id);
  db.comments = db.comments.filter((c) => c.taskId !== id);
  db.attachments = db.attachments.filter((a) => a.taskId !== id);
  compactGroup(db, task.boardId, task.status);
  writeDb(db);
  return true;
}

/**
 * Applies a full column ordering produced by drag-and-drop.
 * Each status maps to the ordered list of task ids in that column.
 * Orders are compacted per (board, status) group.
 */
export function reorderTasks(columns: Partial<Record<TaskStatus, string[]>>): Task[] {
  const db = getDb();

  for (const status of STATUSES) {
    const ids = columns[status];
    if (!Array.isArray(ids)) continue;

    const listedIds = new Set(ids);

    for (const id of ids) {
      const task = db.tasks.find((t) => t.id === id);
      if (task) task.status = status;
    }

    const boardKeys = new Set(
      db.tasks
        .filter((t) => t.status === status)
        .map((t) => t.boardId ?? '__none__')
    );

    for (const key of boardKeys) {
      const group = db.tasks.filter(
        (t) => t.status === status && (t.boardId ?? '__none__') === key
      );
      const listed = ids
        .map((id) => group.find((t) => t.id === id))
        .filter((t): t is Task => Boolean(t));
      const rest = group
        .filter((t) => !listedIds.has(t.id))
        .sort((a, b) => a.order - b.order || (a.createdAt ?? '').localeCompare(b.createdAt ?? ''));
      [...listed, ...rest].forEach((task, index) => {
        task.order = index;
      });
    }
  }

  writeDb(db);
  return db.tasks;
}

// ---------- Comments ----------

export function listComments(taskId: string): Comment[] {
  return getDb()
    .comments.filter((c) => c.taskId === taskId)
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt));
}

export function addComment(taskId: string, text: string): Comment | null {
  const db = getDb();
  const task = db.tasks.find((t) => t.id === taskId);
  if (!task) return null;
  const comment: Comment = {
    id: randomUUID(),
    taskId,
    text,
    createdAt: new Date().toISOString(),
    user: 'Dev Bera',
  };
  db.comments.push(comment);
  writeDb(db);
  return comment;
}

// ---------- Attachments ----------

export function listAttachments(taskId: string): Attachment[] {
  return getDb()
    .attachments.filter((a) => a.taskId === taskId)
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt));
}

export function getAttachment(
  taskId: string,
  attachmentId: string
): Attachment | null {
  return (
    getDb().attachments.find(
      (a) => a.id === attachmentId && a.taskId === taskId
    ) ?? null
  );
}

export function addAttachment(input: {
  taskId: string;
  name: string;
  storedName: string;
  size: number;
}): Attachment | null {
  const db = getDb();
  const task = db.tasks.find((t) => t.id === input.taskId);
  if (!task) return null;
  const attachment: Attachment = {
    id: randomUUID(),
    taskId: input.taskId,
    name: input.name,
    storedName: input.storedName,
    size: input.size,
    createdAt: new Date().toISOString(),
    user: 'Dev Bera',
  };
  db.attachments.push(attachment);
  writeDb(db);
  return attachment;
}
