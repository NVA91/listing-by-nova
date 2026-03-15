import { create } from 'zustand';

interface Todo {
  id: string;
  title: string;
  priority: string;
  status: string;
  isImportant: boolean;
  dueDate: string | null;
}

interface ShoppingList {
  id: string;
  name: string;
  items: { id: string; name: string; url: string | null; isPurchased: boolean }[];
}

interface CalendarNote {
  id: string;
  title: string;
  date: string;
}

interface Store {
  todos: Todo[];
  shoppingLists: ShoppingList[];
  calendarNotes: CalendarNote[];
  setTodos: (todos: Todo[]) => void;
  addTodo: (todo: Todo) => void;
  setShoppingLists: (lists: ShoppingList[]) => void;
  setCalendarNotes: (notes: CalendarNote[]) => void;
}

export const useAppStore = create<Store>((set) => ({
  todos: [],
  shoppingLists: [],
  calendarNotes: [],
  setTodos: (todos) => set({ todos }),
  addTodo: (todo) => set((s) => ({ todos: [todo, ...s.todos] })),
  setShoppingLists: (shoppingLists) => set({ shoppingLists }),
  setCalendarNotes: (calendarNotes) => set({ calendarNotes }),
}));
