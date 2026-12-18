import path from 'node:path'

export const workspaceRoot = path.join(import.meta.dirname, '..', '..', '..')
export const changesetFolder = path.join(workspaceRoot, '.changeset')

export function assertNotNil<TValue>(
  data: TValue,
  message = `Data was nil`,
  assertionContext?: Record<string, unknown>,
  // eslint-disable-next-line unicorn/no-null -- Null needs to be removed from the type as well here
): asserts data is Exclude<TValue, null | undefined> {
  if (data == undefined) {
    assertionContext ??= {
      actualValue: data,
      expectedValue: 'Not null and not undefined',
    }

    throw new Error(message, { cause: assertionContext })
  }
}
