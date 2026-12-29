// The publisher answered, but has no text for the day asked. Told apart from a
// failed load because reopening does not help the reader.
const name = 'UnpublishedError'

export const unpublishedError = (message: string): Error =>
  Object.assign(new Error(message), { name })

export const isUnpublished = (error: unknown): boolean =>
  error instanceof Error && error.name === name
