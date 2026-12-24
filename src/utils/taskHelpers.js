export function filterByStatus(tasks, status) {
  return tasks.filter((task) => task.status === status);
}

export function sortByDate(tasks) {
  return [...tasks].sort((a, b) => {
    const timeA = Date.parse(a.createdAt) || 0;
    const timeB = Date.parse(b.createdAt) || 0;
    return timeA - timeB;
  });
}

export function countByStatus(tasks) {
  return tasks.reduce((counts, task) => {
    const key = task.status || 'unknown';
    counts[key] = (counts[key] || 0) + 1;
    return counts;
  }, {});
}

export function paginate(tasks, page, limit) {
  const safePage = Number.isInteger(page) && page > 0 ? page : 1;
  const safeLimit = Number.isInteger(limit) && limit > 0 ? limit : tasks.length || 1;
  const start = (safePage - 1) * safeLimit;
  return tasks.slice(start, start + safeLimit);
}
