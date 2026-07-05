# TapeNavigation Documentation

## Purpose
Provides tape preview navigation and collection actions inside the home page preview modal.

## Current Structure
- `TapeNavigation.jsx`
  - Container component.
  - Reads `openTapePreview` and `setPreviewError` from `useHomePageStore`.
  - Reads `isAuthenticated` from `useAuth`.
  - Composes the UI from local components and custom hooks.
- `_components/CollectionButton.jsx`
  - Presentational button for the collection action.
  - Shows loading, added, and default states.
- `_components/NavigationButton.jsx`
  - Shared presentational button for `Previous` and `Next`.
- `utils/usePreviewTapeNavigation.js`
  - Encapsulates `handlePrevious`, `handleNext`, and keyboard navigation behavior.
- `utils/useCollectionButtonState.js`
  - Encapsulates collection-status loading and add-to-collection behavior.
- `utils/nextTapeHandler.js`
  - Handles next-tape orchestration and preview error handling.
- `utils/previousTapeHandler.js`
  - Handles previous-tape orchestration and preview error handling.
- `utils/previewNavigationApi.js`
  - API transport layer for tape navigation.
  - `fetchNextTape(currentTapeId)` -> `POST /api/next-tape`
  - `fetchPreviousTape(currentTapeId)` -> `POST /api/previous-tape`
  - Returns `{ id: number | null, message: string }`
- `utils/collectionApi.js`
  - API transport layer for collection actions.
  - `fetchCollectionStatus(tapeId)` -> `GET /api/collections/{tape}`
  - `addTapeToCollection(tapeId)` -> `POST /api/collections`

## Data Flow
1. `TapeNavigation.jsx` wires store state, auth state, hooks, and UI components together.
2. `usePreviewTapeNavigation()` handles button clicks and keyboard shortcuts.
3. Navigation handlers call `previewNavigationApi.js`.
4. `useCollectionButtonState()` checks whether the current tape is already in the user collection.
5. Collection actions call `collectionApi.js`.
6. Any failure is surfaced through `setPreviewError(...)` so the modal can show feedback.

## Namespace Check
- The current component folder name is `_components`, not `components`.
- The active imports in `TapeNavigation.jsx` correctly use:
  - `./_components/CollectionButton`
  - `./_components/NavigationButton`
  - `./utils/useCollectionButtonState`
  - `./utils/usePreviewTapeNavigation`
- The folder path in this feature still uses `_compoennts` at the parent level because that is the existing project directory name.

## Notes
- Keep presentational UI in `_components/`.
- Keep stateful orchestration in `utils/use*.js`.
- Keep raw HTTP request code in `utils/*Api.js`.
- Keep request-specific workflow in `utils/*Handler.js`.
