// Shared app context (set once at bootstrap). Views import { app }.
export const app = {
  store: null, actions: null,
  route: { path: 'today', parts: [] },
  ui: {}, // transient UI state per view (selected tabs etc.)
  render: () => {},
  go: (path) => { location.hash = '#/' + path; },
  get settings() { return this.store.settings; },
  get today() { return this.store.today(); },
};
