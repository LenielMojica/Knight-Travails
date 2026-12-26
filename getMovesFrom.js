export const getMovesFrom = (coordinates) => {
  if (
    coordinates[0] > 7 ||
    coordinates[1] > 7 ||
    coordinates[0] < 0 ||
    coordinates[1] < 0
  ) {
    throw new Error("out of reach node");
  }
  const moves = [
    [coordinates[0] + 2, coordinates[1] + 1],
    [coordinates[0] + 2, coordinates[1] - 1],
    [coordinates[0] + 1, coordinates[1] + 2],
    [coordinates[0] - 1, coordinates[1] + 2],
    [coordinates[0] - 2, coordinates[1] + 1],
    [coordinates[0] - 2, coordinates[1] - 1],
    [coordinates[0] - 1, coordinates[1] + 2],
    [coordinates[0] - 1, coordinates[1] - 2],
  ];
  return moves.filter((node) => {
    return node[0] <= 7 && node[1] <= 7 && node[0] >= 0 && node[1] >= 0;
  });
};
