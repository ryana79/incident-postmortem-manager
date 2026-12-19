import { SpanStatusCode, trace, Tracer } from '@opentelemetry/api';
import { BasicTracerProvider, BatchSpanProcessor } from '@opentelemetry/sdk-trace-base';
import { OTLPTraceExporter } from '@opentelemetry/exporter-trace-otlp-http';
import type { Incident, TimelineEvent } from './types';
import { uuid } from './utils';

const endpoint = process.env.OTEL_EXPORTER_OTLP_TRACES_ENDPOINT;
const provider = endpoint ? new BasicTracerProvider({
  spanProcessors: [new BatchSpanProcessor(new OTLPTraceExporter({ url: endpoint }))],
}) : trace;
const tracer = provider.getTracer('incident-lifecycle');

export function lifecycle(history: TimelineEvent[], before: Incident['status'] | undefined,
  after: Incident['status'], timestamp: string): TimelineEvent[] {
  if (before === after) return history;
  const description = before ? `Status changed from ${before} to ${after}` : `Incident opened as ${after}`;
  return [...history, { id: uuid(), timestamp, author: 'System', description }]
    .sort((a, b) => Date.parse(a.timestamp) - Date.parse(b.timestamp));
}

export async function persist<T>(operation: 'create' | 'update', status: Incident['status'],
  write: () => Promise<T>, source: Tracer = tracer): Promise<T> {
  const span = source.startSpan('incident.' + operation, { attributes: { 'incident.status': status } });
  try {
    const result = await write();
    span.setStatus({ code: SpanStatusCode.OK });
    return result;
  } catch (error) {
    span.setStatus({ code: SpanStatusCode.ERROR });
    throw error;
  } finally {
    span.end();
  }
}
