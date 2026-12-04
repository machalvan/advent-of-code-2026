import '../utils.js'

export const part1 = input => {
  const lines = input.toLines()

  let sum = 0
  for (const line of lines) {
    let added = false
    for (let size = 1; size < line.length; size++) {
      let found = true
      for (let i = 0; i < size; i++) {
        let chars = []
        for (let j = i; j < line.length; j += size) {
          chars.push(line[j])
        }

        if (new Set(chars.filter(n => n !== '?')).size > 1) {
          found = false
          continue
        }
      }

      if (found) {
        sum += size
        added = true
        break
      }
    }

    if (!added) {
      sum += line.length
    }
  }

  return sum
}

export const part2 = input => {
  const line = input.replace(/[\r\n]+/gm, '')
  return part1(line)
}
