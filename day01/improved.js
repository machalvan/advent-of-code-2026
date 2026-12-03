import '../utils.js'

export const part1 = input => {
  let nums = input.toLines().toNums()
  const counts = Object.groupBy(nums, num => num)
  const max = nums.sort((a, b) => counts[b].length - counts[a].length)
  return [...new Set(max)].slice(0, 3).prod()
}

export const part2 = input => {
  let nums = input.toLines().toNums()
  const counts = Object.groupBy(nums, num => num)
  const min = nums.sort((a, b) => counts[a].length - counts[b].length)
  return [...new Set(min)].slice(0, 3).prod()
}
