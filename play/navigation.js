/**
 * Static, hidden-grid navigation for the painted world. Coordinates are pixels
 * in world space; neither the grid nor a grid-sized movement is rendered.
 * Terrain is assumed static for this navigator's lifetime. Create a new one
 * when changing scenes. Invalid starting positions must first use nearest().
 */
export function createNavigator({ width, height, isWalkable, cellSize = 28, radius = 14 }) {
  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0 || typeof isWalkable !== 'function') {
    throw new TypeError('Navigation needs positive dimensions and an isWalkable function.');
  }
  cellSize = Number.isFinite(cellSize) && cellSize >= 8 ? cellSize : 28;
  radius = Number.isFinite(radius) && radius >= 0 ? radius : 14;
  const cols = Math.ceil(width / cellSize), rows = Math.ceil(height / cellSize), count = cols * rows;
  const terrain = new Int8Array(count).fill(-1);
  const knownEdges = new Uint8Array(count), allowedEdges = new Uint8Array(count);
  const offsets = [[0, 0]];
  // A perimeter plus the center protects the complete foot disc in ordinary
  // continuous terrain, without treating every decorative leaf as a wall.
  if (radius > 0) for (let i = 0; i < 16; i++) offsets.push([Math.cos(i * Math.PI / 8) * radius, Math.sin(i * Math.PI / 8) * radius]);
  const directions = [
    [1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1],
  ];
  const sampleStep = Math.min(3, cellSize / 10);
  const finitePoint = p => !!p && Number.isFinite(p.x) && Number.isFinite(p.y);
  const pointAt = index => ({ x: (index % cols + 0.5) * cellSize, y: (Math.floor(index / cols) + 0.5) * cellSize });
  const sqDistance = (a, b) => (a.x - b.x) ** 2 + (a.y - b.y) ** 2;
  const clampPoint = point => ({
    x: Math.max(radius, Math.min(width - radius, point.x)),
    y: Math.max(radius, Math.min(height - radius, point.y)),
  });

  function canMove(x, y) {
    if (!Number.isFinite(x) || !Number.isFinite(y) || x < radius || y < radius || x > width - radius || y > height - radius) return false;
    for (const [dx, dy] of offsets) if (!isWalkable(x + dx, y + dy)) return false;
    return true;
  }

  function gridPassable(index) {
    if (index < 0 || index >= count) return false;
    if (terrain[index] < 0) {
      const p = pointAt(index);
      terrain[index] = canMove(p.x, p.y) ? 1 : 0;
    }
    return terrain[index] === 1;
  }

  function hasLineOfSight(a, b) {
    if (!finitePoint(a) || !finitePoint(b) || !canMove(a.x, a.y) || !canMove(b.x, b.y)) return false;
    const distance = Math.hypot(b.x - a.x, b.y - a.y), steps = Math.ceil(distance / sampleStep);
    // Sample exact grid-boundary crossings as well as regular intervals. A
    // diagonal must not jump across a touching pair of blocked corners merely
    // because a regular interval happened to straddle the zero-width corner.
    for (const axis of ['x', 'y']) {
      const delta = b[axis] - a[axis];
      if (Math.abs(delta) < 0.000001) continue;
      const low = Math.min(a[axis], b[axis]), high = Math.max(a[axis], b[axis]);
      for (let line = (Math.floor(low / cellSize) + 1) * cellSize; line < high; line += cellSize) {
        const t = (line - a[axis]) / delta;
        if (!canMove(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t)) return false;
      }
    }
    for (let i = 1; i < steps; i++) {
      const t = i / steps;
      if (!canMove(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t)) return false;
    }
    return true;
  }

  function closestNode(point, requireVisibility = false) {
    // Examine nearby nodes first; only the fallback scans the whole small
    // world. The common click/attack case does not rebuild the terrain grid.
    const cx = Math.floor(point.x / cellSize), cy = Math.floor(point.y / cellSize);
    const candidates = [];
    for (let y = Math.max(0, cy - 3); y <= Math.min(rows - 1, cy + 3); y++) {
      for (let x = Math.max(0, cx - 3); x <= Math.min(cols - 1, cx + 3); x++) {
        const index = y * cols + x;
        if (gridPassable(index)) candidates.push({ index, distance: sqDistance(pointAt(index), point) });
      }
    }
    candidates.sort((a, b) => a.distance - b.distance);
    for (const item of candidates) if (!requireVisibility || hasLineOfSight(point, pointAt(item.index))) return item.index;
    const fallback = [];
    for (let index = 0; index < count; index++) if (gridPassable(index)) fallback.push({ index, distance: sqDistance(pointAt(index), point) });
    fallback.sort((a, b) => a.distance - b.distance);
    for (const item of fallback) if (!requireVisibility || hasLineOfSight(point, pointAt(item.index))) return item.index;
    return -1;
  }

  function approachBoundary(start, target) {
    const length = Math.hypot(target.x - start.x, target.y - start.y);
    if (length < 0.001) return { ...start };
    const steps = Math.ceil(length / sampleStep);
    let previous = 0;
    for (let i = 1; i <= steps; i++) {
      const current = i / steps;
      if (!canMove(start.x + (target.x - start.x) * current, start.y + (target.y - start.y) * current)) {
        let lo = previous, hi = current;
        for (let n = 0; n < 10; n++) {
          const mid = (lo + hi) / 2;
          if (canMove(start.x + (target.x - start.x) * mid, start.y + (target.y - start.y) * mid)) lo = mid;
          else hi = mid;
        }
        return { x: start.x + (target.x - start.x) * lo, y: start.y + (target.y - start.y) * lo };
      }
      previous = current;
    }
    return { ...target };
  }

  function nearest(point) {
    if (!finitePoint(point) || width < 2 * radius || height < 2 * radius) return null;
    const target = clampPoint(point);
    if (canMove(target.x, target.y)) return target;
    const index = closestNode(target);
    return index < 0 ? null : approachBoundary(pointAt(index), target);
  }

  function edgeAllowed(index, direction) {
    const flag = 1 << direction;
    if (knownEdges[index] & flag) return !!(allowedEdges[index] & flag);
    const x = index % cols, y = Math.floor(index / cols), [dx, dy] = directions[direction];
    const nx = x + dx, ny = y + dy;
    let neighbor = -1, allowed = false;
    if (nx >= 0 && ny >= 0 && nx < cols && ny < rows) {
      neighbor = ny * cols + nx;
      const cornerOpen = !dx || !dy || (gridPassable(y * cols + nx) && gridPassable(ny * cols + x));
      allowed = gridPassable(index) && gridPassable(neighbor) && cornerOpen && hasLineOfSight(pointAt(index), pointAt(neighbor));
    }
    knownEdges[index] |= flag;
    if (allowed) allowedEdges[index] |= flag;
    if (neighbor >= 0) {
      const reverse = 1 << ((direction + 4) % 8);
      knownEdges[neighbor] |= reverse;
      if (allowed) allowedEdges[neighbor] |= reverse;
    }
    return allowed;
  }

  function smooth(from, points) {
    const result = [];
    let anchor = from, cursor = 0;
    while (cursor < points.length) {
      let farthest = cursor;
      for (let i = points.length - 1; i > cursor; i--) {
        if (hasLineOfSight(anchor, points[i])) { farthest = i; break; }
      }
      const next = points[farthest];
      if (sqDistance(anchor, next) > 0.0001) result.push({ ...next });
      anchor = next;
      cursor = farthest + 1;
    }
    return result;
  }

  function findPath(from, to) {
    if (!finitePoint(from) || !finitePoint(to) || !canMove(from.x, from.y)) return [];
    const requested = clampPoint(to), originallyWalkable = canMove(to.x, to.y);
    const targetWalkable = canMove(requested.x, requested.y);
    if (targetWalkable && hasLineOfSight(from, requested)) return sqDistance(from, requested) < 0.0001 ? [] : [requested];
    const start = closestNode(from, true), goal = closestNode(requested, targetWalkable);
    if (start < 0 || goal < 0) return [];
    const costs = new Float64Array(count).fill(Infinity), parents = new Int32Array(count).fill(-1), closed = new Uint8Array(count);
    const goalPoint = pointAt(goal), open = new MinHeap();
    costs[start] = 0;
    open.push(start, Math.hypot(goalPoint.x - pointAt(start).x, goalPoint.y - pointAt(start).y));
    let end = -1, closestReached = start, closestDistance = sqDistance(pointAt(start), requested);
    while (open.length) {
      const index = open.pop();
      if (closed[index]) continue;
      closed[index] = 1;
      const point = pointAt(index), distance = sqDistance(point, requested);
      if (distance < closestDistance) { closestReached = index; closestDistance = distance; }
      if (index === goal) { end = index; break; }
      for (let direction = 0; direction < 8; direction++) {
        if (!edgeAllowed(index, direction)) continue;
        const [dx, dy] = directions[direction], next = index + dy * cols + dx;
        if (closed[next]) continue;
        const candidate = costs[index] + (dx && dy ? Math.SQRT2 : 1) * cellSize;
        if (candidate >= costs[next]) continue;
        costs[next] = candidate;
        parents[next] = index;
        const nextPoint = pointAt(next);
        open.push(next, candidate + Math.hypot(goalPoint.x - nextPoint.x, goalPoint.y - nextPoint.y));
      }
    }
    // A valid but isolated target remains unreachable. A click on blocked
    // terrain may instead settle at the closest point in our reachable region.
    if (end < 0) {
      if (originallyWalkable) return [];
      end = closestReached;
    }
    const route = [];
    let index = end;
    for (let guard = 0; index >= 0 && guard <= count; guard++) {
      route.push(pointAt(index));
      if (index === start) break;
      index = parents[index];
    }
    route.reverse();
    const endpoint = end === goal && targetWalkable ? requested : approachBoundary(pointAt(end), requested);
    if (sqDistance(route[route.length - 1], endpoint) > 0.0001) route.push(endpoint);
    return smooth(from, route);
  }

  return { findPath, canMove, nearest, hasLineOfSight };
}

/** Apply world distance, not frames, to an immutable path. */
export function advanceAlongPath(entity, path, travelDistance) {
  let x = entity.x, y = entity.y, budget = Number.isFinite(travelDistance) ? Math.max(0, travelDistance) : 0, cursor = 0;
  while (cursor < path.length) {
    const point = path[cursor], distance = Math.hypot(point.x - x, point.y - y);
    if (distance < 0.000001) { x = point.x; y = point.y; cursor++; continue; }
    if (budget < distance) {
      x += (point.x - x) / distance * budget;
      y += (point.y - y) / distance * budget;
      break;
    }
    x = point.x; y = point.y; budget -= distance; cursor++;
  }
  return { x, y, path: path.slice(cursor), arrived: cursor >= path.length };
}

class MinHeap {
  constructor() { this.items = []; }
  get length() { return this.items.length; }
  push(index, priority) {
    const item = { index, priority }, items = this.items;
    let child = items.length;
    items.push(item);
    while (child > 0) {
      const parent = (child - 1) >> 1;
      if (items[parent].priority <= priority) break;
      items[child] = items[parent]; child = parent;
    }
    items[child] = item;
  }
  pop() {
    const items = this.items, first = items[0], last = items.pop();
    if (items.length) {
      let parent = 0;
      while (parent * 2 + 1 < items.length) {
        let child = parent * 2 + 1;
        if (child + 1 < items.length && items[child + 1].priority < items[child].priority) child++;
        if (items[child].priority >= last.priority) break;
        items[parent] = items[child]; parent = child;
      }
      items[parent] = last;
    }
    return first.index;
  }
}
