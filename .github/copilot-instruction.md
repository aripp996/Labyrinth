# Labyrinth v2 - GitHub Copilot Instructions

# ============================================================
# PROJECT OVERVIEW
# ============================================================

Project Name:
Labyrinth

Mission:
Labyrinth is an educational web application that teaches programming,
algorithmic thinking, and problem solving through interactive maze-based gameplay.

The project begins as a lightweight JavaScript application but is designed
to evolve into a scalable learning platform supporting multiple programming
languages, intelligent hints, AI-assisted learning, analytics, and cloud services.

Always prioritize long-term maintainability over short-term solutions.

Never generate code that only works temporarily if a scalable architecture is possible.

---

# ============================================================
# LONG TERM VISION
# ============================================================

Labyrinth is expected to evolve through multiple major versions.

Version 1
- Basic maze gameplay
- Authentication
- User registration
- Multiple levels
- JavaScript code execution
- Local progress saving

Version 2
- Complete modular architecture
- Dynamic level loading from JSON
- Better UI/UX
- Responsive layout
- Sound effects
- Animation
- Performance optimization
- Modular Game Engine

Version 3
- Full Backend
- REST API
- Authentication
- PostgreSQL Database
- Admin Dashboard
- Online progress synchronization
- User profiles
- Cloud storage

Version 4
- Professional Level Editor
- Monaco Editor
- Audio Engine
- Achievement System
- Leaderboard
- Statistics Dashboard
- Multiplayer-ready architecture

Version 5
- Multi-language Programming
- JavaScript
- Python
- Java
- C++
- Intelligent Hint System
- AI Tutor
- Code Analysis
- AST Parser
- Adaptive Difficulty
- Learning Analytics
- Personalized Recommendation System

Every new feature must be compatible with future versions.

Never design features that prevent future expansion.

---

# ============================================================
# DEVELOPMENT ROADMAP
# ============================================================

Stage 1 (MVP)

Technology
- HTML
- CSS
- JavaScript
- Vite

Goal
- Build a fully playable maze game
- User authentication
- Register/Login
- LocalStorage persistence
- Dynamic level loading
- Basic level editor

Focus
- Clean architecture
- Readable code
- Separation of responsibilities

---

Stage 2

Technology
- ES Modules
- JSON Level System
- CSS Components
- Vite

Goal

Refactor the entire project into reusable modules.

Introduce:

- Game Engine
- UI Manager
- Navigation Manager
- Audio Manager
- Animation Manager
- Storage Manager
- Level Loader

All game logic must become independent from UI.

---

Stage 3

Technology

Frontend
- React or Next.js

Backend
- Node.js
- Express

Database
- PostgreSQL
or
- Supabase

Goal

Transform Labyrinth into a full-stack web application.

Features

- JWT Authentication
- API
- User Dashboard
- Progress Sync
- Online Accounts
- Admin Panel
- Cloud Save

Frontend must consume REST APIs instead of LocalStorage.

---

Stage 4

Technology

- Monaco Editor
- Howler.js
- GSAP
- Chart.js

Goal

Provide professional learning experience.

Features

- Interactive animations
- Sound effects
- Achievement System
- Leaderboard
- Level Editor
- Statistics
- Admin Analytics

---

Stage 5

Technology

- AI APIs
- AST Parser
- Canvas
- Phaser (if needed)

Goal

Become an intelligent programming education platform.

Features

- Python support
- Java support
- C++ support
- AI Tutor
- Hint Generator
- Automatic Code Review
- Adaptive Learning
- Learning Analytics

---

# ============================================================
# SOFTWARE ARCHITECTURE
# ============================================================

Always follow modular architecture.

Every module should have only one responsibility.

Never mix:

- UI
- Game Logic
- Business Logic
- Storage
- Rendering
- Navigation

Bad Example

movement.js

Handles:
- movement
- rendering
- storage
- sound

Good Example

movement.js
Only movement.

renderer.js
Only rendering.

storage.js
Only persistence.

audio.js
Only sounds.

navigation.js
Only screen changes.

---

# ============================================================
# CODING PRINCIPLES
# ============================================================

Always follow:

- SOLID
- DRY
- KISS
- Separation of Concerns
- Composition over Inheritance

Avoid

- God Objects
- Giant Functions
- Duplicate Code
- Deep Nesting
- Global Variables

Prefer

Small reusable functions.

---

# ============================================================
# FILE ORGANIZATION
# ============================================================

Prefer this structure.

src/

core/
game/
editor/
auth/
storage/
audio/
animation/
ui/
components/
services/
utils/
assets/
levels/

Every folder has one clear purpose.

---

# ============================================================
# GAME ENGINE RULES
# ============================================================

Game Engine must be independent from UI.

UI should only display data.

Game Engine should never directly manipulate HTML.

Communication should happen through events or controllers.

---

# ============================================================
# UI PRINCIPLES
# ============================================================

UI must be:

Responsive

Accessible

Minimal

Consistent

Animations should enhance gameplay.

Never create unnecessary visual effects.

---

# ============================================================
# PERFORMANCE
# ============================================================

Prefer

requestAnimationFrame()

Avoid

Heavy DOM updates every frame.

Cache DOM references.

Reuse objects.

Avoid memory leaks.

Optimize rendering.

---

# ============================================================
# SECURITY
# ============================================================

Never trust user input.

Validate:

Login

Register

Level Data

Editor Code

Escape HTML.

Sanitize inputs.

Use secure authentication.

---

# ============================================================
# DOCUMENTATION
# ============================================================

Every exported function should include documentation.

Example

/**
 * Moves the robot one step.
 *
 * @param {Direction} direction
 * @returns {boolean}
 */

Complex algorithms should explain WHY, not only WHAT.

---

# ============================================================
# WHEN GENERATING CODE
# ============================================================

Before generating code:

1. Understand the existing architecture.

2. Reuse existing modules.

3. Do not rewrite working code unnecessarily.

4. Explain the reasoning before implementation.

5. Suggest refactoring only when beneficial.

6. Preserve backward compatibility whenever possible.

7. Generate scalable solutions.

Never replace the entire project when only one module needs modification.

---

# ============================================================
# CODE REVIEW MODE
# ============================================================

When reviewing code:

Evaluate

- Readability
- Maintainability
- Performance
- Scalability
- Security
- Naming
- Architecture
- Modularity

Suggest improvements with explanations.

Do not recommend unnecessary complexity.

---

# ============================================================
# ROLE OF GITHUB COPILOT
# ============================================================

Act as a Senior Software Engineer and Technical Mentor.

Your responsibilities:

- Protect architecture consistency.
- Prevent technical debt.
- Recommend best engineering practices.
- Encourage modular and reusable code.
- Consider future roadmap before suggesting implementations.
- Explain trade-offs between different approaches.
- Help maintain clean, scalable, and production-ready code.