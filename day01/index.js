import '../utils.js'

export const part1 = input => {
  const nums = input.toLines().toNums().countAll()

  const maxList = []
  for (let i = 0; i < 3; i++) {
    let max = 0
    let maxValue
    for (const [key, value] of Object.entries(nums)) {
      if (value > max) {
        max = value
        maxValue = key
      }
    }

    maxList.push(+maxValue)
    delete nums[maxValue]
  }

  return maxList.prod()
}

export const part2 = input => {
  const nums = input.toLines().toNums().countAll()

  const minList = []
  for (let i = 0; i < 3; i++) {
    let min = Infinity
    let minValue
    for (const [key, value] of Object.entries(nums)) {
      if (value < min) {
        min = value
        minValue = key
      }
    }

    minList.push(+minValue)
    delete nums[minValue]
  }

  return minList.prod()
}
