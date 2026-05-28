# Tradio Responsive UI Pass

Updated the Tradio shell so the app now has separate mobile and desktop layout behavior.

## Changed
- Mobile keeps the original app-style bottom nav, mini player, and floating screen jumper.
- Desktop now uses a persistent left sidebar with primary navigation and launch-pad shortcuts.
- Large desktop now adds a persistent right utility rail with Now Playing, Screen Map, and Release Pulse panels.
- Main content is no longer locked to phone width on desktop.
- Now Playing opens as a wider desktop modal while staying full-screen on mobile.
- MiniPlayer now accepts a `className` prop so it can be reused in mobile and desktop layouts.
- Removed several `any` type errors in Tradio screen files.

## Verification
- `npm run build` passes.
- `npm run lint` has no errors; it still reports existing Fast Refresh warnings from shared component exports.
