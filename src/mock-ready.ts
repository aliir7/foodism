// Do not block the first paint on the service worker. Only API calls need it.
let startup: Promise<unknown> | undefined;
export function ensureMocks() {
  return (startup ??= import('./mocks/browser')
    .then(({ worker }) => worker.start({ onUnhandledRequest: 'bypass' }))
    .catch((error) => {
      startup = undefined;
      throw error;
    }));
}
