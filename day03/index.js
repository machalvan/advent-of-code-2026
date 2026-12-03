import '../utils.js'

export const part1 = input => {
  const grid = input.toGrid()
  const points = new Set()

  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[r].length; c++) {
      if (grid[r][c] === '#') points.add(r + ',' + c)
    }
  }

  let count = 0
  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[r].length; c++) {
      for (
        let size = 1;
        size < Math.min(grid.length - r, grid.length - c);
        size++
      ) {
        let p1 = [r, c]
        let p2 = [r + size, c]
        let p3 = [r, c + size]
        let p4 = [r + size, c + size]

        if ([p1, p2, p3, p4].every(ps => points.has(ps.join(',')))) count++
      }
    }
  }

  return count
}

export const part2 = input => {
  const grid = input.toGrid()
  const points = new Set()

  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[r].length; c++) {
      if (grid[r][c] === '#') points.add(r + ',' + c)
    }
  }

  let count = 0
  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[r].length; c++) {
      for (
        let size = 1;
        size < Math.min(grid.length - r, grid.length - c);
        size++
      ) {
        for (let offset = -size; offset < size; offset++) {
          let p1 = [r, c]
          let p2 = [r + offset, c + size]
          let p3 = [r + size, c - offset]
          let p4 = [r + size + offset, c + size - offset]

          if ([p1, p2, p3, p4].every(ps => points.has(ps.join(',')))) count++
        }
      }
    }
  }

  return count
}
