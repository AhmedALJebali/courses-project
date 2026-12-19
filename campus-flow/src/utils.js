export const statuses = {
  todo: "To Do",
  "in-progress": "In Progress",
  completed: "Completed",
};

export const priorities = {
  low: "Low",
  medium: "Medium",
  high: "High",
};

export function formatDate(date) {
  return new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

export function today() {
  return new Date().toLocaleDateString("en-CA");
}