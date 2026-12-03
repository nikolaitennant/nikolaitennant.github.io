// Reserve before every upstream request, including retries. All regions send
// their reservations to the same durable object before they call the provider.
export const limits = {
  perWindow: 8,
  perVisitorDay: 30,
  perDay: 80,
  perMonth: 500,
  inputBytes: 12000,
  outputTokens: 420,
} as const;
const windowMs = 10 * 60 * 1000;
type Visitor = { dayCalls: number; since: number; calls: number };
type Ledger = {
  day: string;
  month: string;
  dayCalls: number;
  monthCalls: number;
  visitors: Record<string, Visitor>;
};
type Transaction = {
  get<T>(key: string): Promise<T | undefined>;
  put<T>(key: string, value: T): Promise<void>;
};
type Storage = { transaction<T>(cb: (txn: Transaction) => Promise<T>): Promise<T> };

export class PipUsage {
  constructor(private ctx: { storage: Storage }) {}

  async fetch(request: Request) {
    const visitor = request.headers.get("X-Pip-Visitor");
    if (request.method !== "POST" || !visitor || !/^[a-f0-9]{64}$/.test(visitor))
      return new Response(null, { status: 400 });
    const wait = await this.ctx.storage.transaction(async (txn) => {
      const now = Date.now();
      const date = new Date(now).toISOString();
      const day = date.slice(0, 10),
        month = day.slice(0, 7);
      const previous = await txn.get<Ledger>("usage");
      const ledger: Ledger =
        previous?.day === day
          ? previous
          : {
              day,
              month,
              dayCalls: 0,
              monthCalls: previous?.month === month ? previous.monthCalls : 0,
              visitors: {},
            };
      const item = ledger.visitors[visitor] ?? { dayCalls: 0, calls: 0, since: now };
      if (now - item.since >= windowMs) {
        item.since = now;
        item.calls = 0;
      }
      if (ledger.monthCalls >= limits.perMonth) {
        return Date.UTC(Number(day.slice(0, 4)), Number(day.slice(5, 7)), 1) - now;
      }
      if (ledger.dayCalls >= limits.perDay || item.dayCalls >= limits.perVisitorDay)
        return Date.parse(day + "T00:00:00Z") + 86400000 - now;
      if (item.calls >= limits.perWindow) return windowMs - (now - item.since);
      item.dayCalls++;
      item.calls++;
      ledger.dayCalls++;
      ledger.monthCalls++;
      ledger.visitors[visitor] = item;
      await txn.put("usage", ledger);
      return 0;
    });
    return wait
      ? new Response(null, {
          status: 429,
          headers: { "Retry-After": String(Math.max(1, Math.ceil(wait / 1000))) },
        })
      : new Response(null, { status: 204 });
  }
}
