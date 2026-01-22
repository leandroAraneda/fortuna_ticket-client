// Utility to generate unique random numbers
export function generateRandomNumbers(count: number, min = 1, max = 500): number[] {
  const numbers: number[] = []
  const usedNumbers = new Set<number>()

  while (numbers.length < count && numbers.length < max - min + 1) {
    const randomNumber = Math.floor(Math.random() * (max - min + 1)) + min

    if (!usedNumbers.has(randomNumber)) {
      usedNumbers.add(randomNumber)
      numbers.push(randomNumber)
    }
  }

  return numbers.sort((a, b) => a - b)
}

// Function to format numbers as string
export function formatNumbers(numbers: number[]): string {
  return numbers.join(", ")
}

// Function to validate number range
export function validateNumberRange(numbers: number[], min = 1, max = 500): boolean {
  return numbers.every((num) => num >= min && num <= max)
}
