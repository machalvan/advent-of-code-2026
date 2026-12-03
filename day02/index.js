import '../utils.js'

const PATTERN = 'roygbv'.repeat(1000000)

export const part1 = input => {
  const waypoints = input.split('')

  let i = 0
  for (const char of waypoints) {
    i = PATTERN.indexOf(char, i + 1)
  }

  return i
}

export const part2 = input => {
  const r = input.split('r').length - 1
  const o = input.split('o').length - 1
  const y = input.split('y').length - 1
  const g = input.split('g').length - 1
  const b = input.split('b').length - 1
  const v = input.split('v').length - 1

  const newInput =
    'r'.repeat(r) +
    'v'.repeat(v) +
    'b'.repeat(b) +
    'g'.repeat(g) +
    'y'.repeat(y) +
    'o'.repeat(o)

  return part1(newInput)
}
