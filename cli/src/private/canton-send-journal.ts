// Stub for the failing-test commit; the implementation follows.
export type CantonSendCommandId = string & {
  readonly brand: "CantonSendCommandId";
};
export type CantonSendJournalEntry = any;
const NOT_IMPLEMENTED = "canton send journal: not implemented";
export function parseCantonSendCommandId(text: string): CantonSendCommandId {
  return text as CantonSendCommandId;
}
export function parseCantonSendJournalEntry(_json: unknown): never {
  throw new Error(NOT_IMPLEMENTED);
}
export function defaultCantonSendJournalDirectory(_home: string): never {
  throw new Error(NOT_IMPLEMENTED);
}
export class CantonSendJournal {
  constructor(
    readonly directory: string,
    readonly entriesMax?: number
  ) {}
  entryPath(_commandId: string): never {
    throw new Error(NOT_IMPLEMENTED);
  }
  readEntry(_commandId: string): never {
    throw new Error(NOT_IMPLEMENTED);
  }
  createEntry(_entry: unknown): never {
    throw new Error(NOT_IMPLEMENTED);
  }
  recordCommitted(_commandId: string, _updateId: string): never {
    throw new Error(NOT_IMPLEMENTED);
  }
}
