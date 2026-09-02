import { openDB } from 'idb';
import type { DBSchema, IDBPDatabase } from 'idb';

export interface Habit {
  id: string;
  name: string;
  color: string;
  reminderTime: string | null;
  createdAt: number;
}

export interface Checkin {
  id: string;
  habitId: string;
  date: string; // YYYY-MM-DD
}

interface HabitTrackerDB extends DBSchema {
  habits: {
    key: string;
    value: Habit;
  };
  checkins: {
    key: string;
    value: Checkin;
    indexes: {
      'by-habit': string;
      'by-date': string;
    };
  };
}

const DB_NAME = 'habit-tracker-db';
const DB_VERSION = 1;

let dbPromise: Promise<IDBPDatabase<HabitTrackerDB>> | null = null;

export const initDB = () => {
  if (!dbPromise) {
    dbPromise = openDB<HabitTrackerDB>(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains('habits')) {
          db.createObjectStore('habits', { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains('checkins')) {
          const checkinStore = db.createObjectStore('checkins', { keyPath: 'id' });
          checkinStore.createIndex('by-habit', 'habitId');
          checkinStore.createIndex('by-date', 'date');
        }
      },
    });
  }
  return dbPromise;
};

// Habit Operations
export const getHabits = async () => {
  const db = await initDB();
  return db.getAll('habits');
};

export const addHabit = async (habit: Habit) => {
  const db = await initDB();
  return db.put('habits', habit);
};

export const deleteHabit = async (id: string) => {
  const db = await initDB();
  // Delete all associated check-ins first
  const tx = db.transaction(['habits', 'checkins'], 'readwrite');
  
  const checkinsIndex = tx.objectStore('checkins').index('by-habit');
  let cursor = await checkinsIndex.openCursor(IDBKeyRange.only(id));
  while (cursor) {
    await cursor.delete();
    cursor = await cursor.continue();
  }
  
  await tx.objectStore('habits').delete(id);
  await tx.done;
};

// Check-in Operations
export const getCheckins = async () => {
  const db = await initDB();
  return db.getAll('checkins');
};

export const toggleCheckin = async (habitId: string, date: string) => {
  const db = await initDB();
  const id = `${habitId}-${date}`;
  const tx = db.transaction('checkins', 'readwrite');
  const store = tx.objectStore('checkins');
  
  const existing = await store.get(id);
  
  if (existing) {
    await store.delete(id);
    await tx.done;
    return false; // indicates it was removed
  } else {
    await store.put({ id, habitId, date });
    await tx.done;
    return true; // indicates it was added
  }
};
