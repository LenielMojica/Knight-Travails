import { getShortestPath } from "./getFastestPath.js";
import { getMovesFrom } from "./getMovesFrom.js";
describe("getKnightMoves", () => {
  test("returns all the possible moves when the knight is in a corner with less than 8 moves available", () => {
    const result = getMovesFrom([0, 0]);
    expect(result).toEqual(
      expect.arrayContaining([
        [2, 1],
        [1, 2],
      ]),
    );
    expect(result).toHaveLength(2);
  });
  test("returns all the possible moves when the node has 8 available moves", () => {
    const result = getMovesFrom([3, 3]);
    expect(result).toEqual(
      expect.arrayContaining([
        [5, 4],
        [4, 5],
        [5, 2],
        [2, 5],
        [1, 4],
      ]),
    );
    expect(getMovesFrom([3, 3])).toHaveLength(result.length);
  });
  test("throws error when given initial node is not on the board", () => {
    expect(() => getMovesFrom([-1, 20])).toThrow("out of reach node");
  });
  test("gets the fastest path to a node", () => {
    const path = getShortestPath([3, 3], [4, 3]);

    expect(path).toHaveLength(4);
    expect(path[0]).toEqual([3, 3]);
    expect(path[path.length - 1]).toEqual([4, 3]);
  });
  test("when given the initial node as target returns it", () => {
    const path = getShortestPath([0, 0], [0, 0]);

    expect(path).toHaveLength(1);
    expect(path[0]).toEqual([0, 0]);
    expect(path[path.length - 1]).toEqual([0, 0]);
  });
});
