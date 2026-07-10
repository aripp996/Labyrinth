# Labyrinth Version 3 Backend-Ready Architecture

This document outlines the structural refactoring performed on the Labyrinth v2 codebase to prepare it for future Full-Stack integration (Version 3).

## 1. Architecture Before Refactoring (v2.0)

In Labyrinth v2.0, the architecture suffered from tight coupling between the user interface, game execution, and data persistence:

- **Storage Coupling:** Modules scattered throughout the app (`ui/world-map.js`, `game/level.js`, `auth/login.js`) imported and called `storage/storage.js` directly.
- **Synchronous Logic:** All data retrieval was synchronous and assumed `localStorage` was instantly available. 
- **Separation of Concerns Violations:** 
  - `game/level.js` both fetched data from JSON models and modified the DOM (level selection UI).
  - `game/board.js` maintained the active level state (coins, current map grid) while simultaneously rendering HTML elements.

```
UI / Game Components
       │
       ▼
storage/storage.js  ──►  localStorage
```

## 2. Architecture After Refactoring (Backend-Ready)

The architecture has been transformed to use a strict **Service Layer Abstraction Pattern**. 

- **Object-Oriented API Facades:** The service layer exports high-level Objects (`AuthService`, `LevelService`) instead of lower-level storage helper functions.
- **Asynchronous Execution:** All data-oriented operations return `Promises` via the `async/await` syntax. This mimics network latency constraints for the frontend components.
- **Strict Separation of Concerns:**
  - `ui/level-list.js` handles DOM rendering for the menu.
  - `services/game-state.service.js` handles in-memory grid data. 
  - `game/board.js` and `game/robot.js` are completely pure mathematical or rendering utilities.

```
UI Controllers (auth/, ui/) & Game Logic (game/)
                            │
               (async await Promises)
                            ▼
    Service Abstraction Layer (services/*.service.js)
                            │
            (internal v2 storage fallbacks)
                            ▼
                   storage/storage.js  ──►  localStorage
```

## 3. Folder Structure Changes

```text
src/
├── auth/                 # Pure UI form handlers (Login, Register)
├── game/                 # Pure Game Rules & Display
│   ├── board.js          # Pure Renderer: grids & cells
│   ├── collision.js      # Pure Logic: boundaries
│   ├── level.js          # Controller: orchestrates state change
│   ├── movement.js       # Controller: execution loop
│   └── robot.js          # Pure Math: calculate coordinates
├── services/             # NEW: Data & API Abstraction Layer
│   ├── auth.service.js
│   ├── game-state.service.js
│   ├── level.service.js
│   ├── progress.service.js
│   └── settings.service.js
├── storage/              # Low-level Data Access (to be deprecated in v3)
│   └── storage.js
├── ui/                   # Pure User Interface
│   └── level-list.js     # NEW: Extracted UI logic for Level Select Menu
└── utils/
```

## 4. Responsibilities of Every Module

### Service Layer (The Abstraction)
- **`services/auth.service.js`**: Handles user authentication (`login`, `register`, `logout`, `getCurrentUser`).
- **`services/progress.service.js`**: Deals exclusively with user achievements (`getProgress`, `saveProgress`, `unlockLevel`).
- **`services/settings.service.js`**: Manages application preferences (`getSettings`, `saveSettings`).
- **`services/level.service.js`**: Handles network retrieval (or memory cache) of the JSON level files `getLevels()`, `getLevelById()`. 
- **`services/game-state.service.js`**: Acts as a state container (Redux-lite) holding the active map matrix, robot coordinates, and coin count without any DOM knowledge.

### Game Modules
- **`game/board.js`**: Only responsibile for taking the current data in `game-state` and generating `<div>` DOM cells.
- **`game/robot.js`**: Maps text commands (`move_right()`) to mathematical coordinate deltas (`dx: 1, dy: 0`).
- **`game/collision.js`**: Determines whether a requested coordinate is out of bounds or a wall.
- **`game/level.js`**: Evaluates when levels begin or terminate. No longer touches the DOM or does network requests.
- **`game/movement.js`**: The runtime loop. Executes parsed commands, checks collisions, updates game-state, and dictates success/failure.

### UI & Auth Modules
- **`auth/login.js` & `auth/register.js`**: Listens to submit events, grabs inputs, alerts errors, and awaits `AuthService`.
- **`ui/level-list.js`**: Injected with an array of level data, generates the DOM `button` elements for the menu.
- **`ui/world-map.js`**: Uses `LevelService` and `ProgressService` to construct the scalable SVG map layout. 
- **`ui/setting.js`**: Binds HTML toggle checkboxes to the `SettingsService.saveSetting` method.
- **`main.js`**: Bootstraps the application by delegating listeners.

## 5. Why this Architecture is Ready for Backend Integration

The transition from Version 2 to Version 3 (Full Stack) is typically excruciating because apps improperly tie HTTP calls or storage APIs directly deeply into their interface files.

**This refactoring guarantees a frictionless v3 upgrade:**

1. **The UI is completely blind:** `login.js` calls `await AuthService.login(u, p)`. It does not know if that data is being verified against `localStorage` or against a remote secure Express.js/Supabase endpoint.
2. **True API Timing:** By making the abstraction layer methods heavily rely on `async` promises, we have proactively forced the frontend to handle potential network latency scenarios. Adding `fetch` calls to an external REST interface will not break UI behavior or cause race conditions.
3. **Plug-and-Play Endpoints:** To build Version 3, developers do not need to modify anything inside `src/ui/` or `src/game/`. They merely open the `src/services/` files, delete the `storage.js` imports, and write standard `fetch("https://api.game.com/...")` implementation.
