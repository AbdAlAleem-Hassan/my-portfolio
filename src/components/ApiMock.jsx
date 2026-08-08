const endpoints = [
  { method: 'GET', path: '/api/products', color: 'text-teal-light border-teal/30 bg-teal/10' },
  { method: 'POST', path: '/api/basket', color: 'text-amber-300 border-amber-300/30 bg-amber-300/10' },
  { method: 'POST', path: '/api/payments', color: 'text-violet border-violet/30 bg-violet/10' },
  { method: 'GET', path: '/api/orders/{id}', color: 'text-teal-light border-teal/30 bg-teal/10' },
];

export default function ApiMock() {
  return (
    <div className="flex h-full w-full flex-col justify-center bg-surface p-5">
      <div className="mb-3 flex items-center justify-between">
        <span className="rounded-full border border-teal/30 bg-teal/10 px-2.5 py-1 font-mono text-[10px] text-teal-light">
          Swagger · OpenAPI
        </span>
        <span className="font-mono text-[10px] text-muted">200 OK</span>
      </div>
      <div className="space-y-2">
        {endpoints.map((e) => (
          <div
            key={e.path}
            className="flex items-center gap-3 rounded-lg border border-border bg-card/70 px-3 py-2 font-mono text-[11px]"
          >
            <span className={`rounded border px-1.5 py-0.5 font-semibold ${e.color}`}>{e.method}</span>
            <span className="text-slate-300">{e.path}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-2 font-mono text-[10px] text-muted">
        <span className="h-1.5 w-1.5 rounded-full bg-teal animate-blink" />
        Redis cache · avg 42ms
      </div>
    </div>
  );
}
