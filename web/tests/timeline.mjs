import assert from 'node:assert/strict';
import { demoStore } from '../src/demoStore.ts';
const storage = new Map();
globalThis.window = {};
Object.defineProperty(globalThis, 'localStorage', { value: {
  getItem: key => storage.get(key), setItem: (key, value) => storage.set(key, value),
}});
const { id } = demoStore.createIncident({
  title: 'Fixture', startedAt: new Date().toISOString(), severity: 'SEV2', status: 'investigating',
});
demoStore.updateIncident(id, { title: 'Renamed' });
demoStore.updateIncident(id, { status: 'resolved' });
demoStore.updateIncident(id, { status: 'resolved' });
assert.deepEqual(demoStore.getIncident(id).timeline.map(e => e.description), [
  'Incident opened as investigating', 'Status changed from investigating to resolved',
]);
