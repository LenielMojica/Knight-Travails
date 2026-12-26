import { getMovesFrom } from "./getMovesFrom.js";
export const getShortestPath = (start, destination) => {
  let queue = [start];
  let path = new Set();
  path.add(start.join(","));
  let head = 0;

  while (
    queue[head][0] !== destination[0] ||
    queue[head][1] !== destination[1]
  ) {
    let adjacentNodes = getMovesFrom(queue[head]);
    let steps = adjacentNodes.length;
    console.log("Square ", queue[head], "Added:", steps, "to the queue");
    queue.push(...adjacentNodes);
    for (const node of adjacentNodes) {
      path.add(node.join(","));
    }
    head++;
  }
  return path;
};
console.log(getShortestPath([0, 0], [1, 2]));
