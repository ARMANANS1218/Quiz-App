import { openDB } from 'idb';

const DB_NAME = 'quizHistoryDB';
const STORE_NAME = 'history';

export const initDB = async () => {
  return openDB(DB_NAME, 1, {
    upgrade(db) {
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id', autoIncrement: true });
      }
    }
  });
};

export const addHistoryRecord = async (record) => {
  const db = await initDB();
  return db.add(STORE_NAME, record);
};

export const getHistoryRecords = async () => {
  const db = await initDB();
  return db.getAll(STORE_NAME);
};

export const clearHistoryRecords = async () => {
  const db = await initDB();
  return db.clear(STORE_NAME);
};
