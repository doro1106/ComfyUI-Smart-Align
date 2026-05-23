import type { OperationSnapshot } from "./types"

const stack: OperationSnapshot[] = []

export function pushSnapshot(snapshot: OperationSnapshot): void {
  stack.push(snapshot)
  if (stack.length > 50) {
    stack.shift()
  }
}

export function popSnapshot(): OperationSnapshot | undefined {
  return stack.pop()
}

export function peekSnapshot(): OperationSnapshot | undefined {
  return stack[stack.length - 1]
}

export function clearSnapshots(): void {
  stack.length = 0
}
