# Architecture Guidelines

## Philosophy

Labyrinth follows a modular architecture.

Every module has a single responsibility.

The architecture must remain scalable because the project will continue to grow until Version 5.

Never sacrifice maintainability for short-term convenience.

---

# General Rules

Each module should have one clear purpose.

Avoid large files containing multiple unrelated responsibilities.

Good Examples

movement.js
→ Player movement only

collision.js
→ Collision detection only

renderer.js
→ Rendering only

storage.js
→ LocalStorage only

navigation.js
→ Screen switching only

audio.js
→ Audio management only

animation.js
→ Animation handling only

editor.js
→ Monaco Editor integration only

---

# Separation of Concerns

Never mix:

UI

Game Logic

Business Logic

Persistence

Rendering

Networking

Example

BAD

movement.js

- move robot
- save progress
- update HTML
- play sound

GOOD

movement.js
↓

renderer.js
↓

storage.js
↓

audio.js

Each module performs one responsibility.

---

# Dependency Rules

UI may call Game Engine.

Game Engine should never directly manipulate HTML.

Game Engine should communicate through interfaces or controllers.

Storage should never manipulate UI.

Renderer should never contain game logic.

---

# Folder Organization

Prefer:

src/

assets/

components/

core/

editor/

game/

levels/

services/

storage/

ui/

utils/

Every folder should have one clear purpose.

---

# Future Architecture

Version 3

REST API Layer

Authentication Layer

Repository Pattern

Database Layer

Version 4

Audio Engine

Achievement Engine

Statistics Engine

Level Editor Engine

Version 5

AI Module

Hint Engine

Learning Analytics

Parser Engine

Language Engine

Design today's code so these modules can be added without rewriting the project.

---

# Modification Rules

Before modifying code:

Understand existing architecture.

Reuse existing modules.

Avoid duplicate functionality.

Never rewrite working modules without justification.