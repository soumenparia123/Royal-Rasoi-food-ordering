import { foods as seedFoods } from "../data/foods";

const KEY = "rr_admin_foods";

function readFoods() {
  try {
    const stored = localStorage.getItem(KEY);
    if (stored) return JSON.parse(stored);
  } catch {}
  return seedFoods;
}
function writeFoods(list) {
  localStorage.setItem(KEY, JSON.stringify(list));
}

export function listFoods() {
  return readFoods();
}

export function addFood(food) {
  const list = readFoods();
  const newFood = { ...food, id: Date.now(), rating: 0, reviewCount: 0 };
  writeFoods([newFood, ...list]);
  return newFood;
}

export function updateFood(id, updates) {
  const list = readFoods().map((f) => (f.id === id ? { ...f, ...updates } : f));
  writeFoods(list);
}

export function deleteFood(id) {
  writeFoods(readFoods().filter((f) => f.id !== id));
}

export function toggleAvailability(id) {
  const list = readFoods().map((f) => (f.id === id ? { ...f, available: f.available === false ? true : false } : f));
  writeFoods(list);
}
