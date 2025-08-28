export type Task = {
  id: number;
  content: string;
  isDone: boolean;
};

export type Action =
  | { type: 'add'; id: number; content: string }
  | { type: 'remove'; id: number }
  | { type: 'change'; id: number; content: string; isDone: boolean };