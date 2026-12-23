type Untyped = ReturnType<typeof JSON.parse>;

export const legacy = (value: unknown): Untyped => value;
