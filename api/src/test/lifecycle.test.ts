import { BasicTracerProvider, InMemorySpanExporter, SimpleSpanProcessor } from '@opentelemetry/sdk-trace-base';
import { lifecycle, persist } from '../lifecycle';

test('records creation and actual transitions once in time order', () => {
  const opened = lifecycle([], undefined, 'investigating', '2026-01-01T00:00:00Z');
  expect(lifecycle(opened, 'investigating', 'investigating', '2026-01-01T00:01:00Z')).toBe(opened);
  const events = lifecycle(opened, 'investigating', 'resolved', '2026-01-01T00:02:00Z');
  expect(events.map(e => e.description)).toEqual(['Incident opened as investigating', 'Status changed from investigating to resolved']);
});

test('finishes spans on success and errors without exporting incident content', async () => {
  const sink = new InMemorySpanExporter();
  const provider = new BasicTracerProvider({ spanProcessors: [new SimpleSpanProcessor(sink)] });
  const tracer = provider.getTracer('test');
  await persist('create', 'investigating', async () => 'private', tracer);
  await expect(persist('update', 'resolved', async () => { throw Error('private'); }, tracer)).rejects.toThrow();
  await provider.forceFlush();
  const spans = sink.getFinishedSpans();
  expect(spans.map(s => s.status.code)).toEqual([1, 2]);
  expect(spans.map(s => s.attributes)).toEqual([{'incident.status':'investigating'}, {'incident.status':'resolved'}]);
});
