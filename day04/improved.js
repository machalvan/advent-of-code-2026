import '../utils.js'

function findSize(line) {
  outer: for (let size = 1; size < line.length; size++) {
    for (let i = 0; i < size; i++) {
      let chars = []
      for (let j = i; j < line.length; j += size) {
        chars.push(line[j])
      }

      if (new Set(chars.filter(n => n !== '?')).size > 1) continue outer
    }

    return size
  }

  return line.length
}

export const part1 = input => {
  const lines = input.toLines()

  let sum = 0
  for (const line of lines) {
    sum += findSize(line)
  }

  return sum
}

export const part2 = input => {
  const line = input.replace(/[\r\n]+/gm, '')
  return part1(line)
}
