import { getMovesFrom } from "./getMovesFrom.js";
export const getShortestPath = (start, destination) => {
  let queue = [[start]];
  let cameFrom = new Map();
  cameFrom.set(start.join(","));
  let head = 0;

  while (
    queue[head][0][0] !== destination[0] ||
    queue[head][0][1] !== destination[1]
  ) {
    let adjacentNodes = getMovesFrom(queue[head][0]);

    for (const node of adjacentNodes) {
      queue.push([node, queue[head][0]]);
      if (!cameFrom.has(node.join(","))) {
        cameFrom.set(node.join(","), queue[head][0].join(","));
      }
    }

    head++;
  }

  const getSteps = (target) => {
    let getParent = (target) => cameFrom.get(target);
    let result = [target.split(",").map(Number)];
    while (getParent(target) !== undefined) {
      result.push(getParent(target).split(",").map(Number));
      target = getParent(target);
    }
    return result.reverse();
  };

  return getSteps(queue[head][0].join(","));
};
