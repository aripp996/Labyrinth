# Labyrinth – Interactive Programming Learning Game

![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow)
![Node.js](https://img.shields.io/badge/Node.js-Express-green)
![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-blue)
![Vite](https://img.shields.io/badge/Vite-Frontend-646CFF)
![License](https://img.shields.io/badge/License-MIT-green)

## 📖 Project Description
Labyrinth is an interactive puzzle-adventure game designed as an educational tool for learning programming. Built deliberately as a **Single Page Application (SPA)**, the game masks code-learning mechanics behind a rich, tactile UI mimicking a beautiful indie puzzle game.

The primary objective is to help beginners internalize logic flow, algorithms, and syntax by navigating a character through complex interactive levels using Python-based code execution visually rendering the path finding algorithms dynamically on screen.

## ✨ Features
- **User Authentication (JWT)**: Secure user registration and login workflows.
- **Persistent Progress**: Server-synced level progression allowing users to resume gameplay anywhere.
- **User Settings**: Dynamic adjustments for game hints, cheat sheets, and integrated audio toggles.
- **Interactive Levels**: Live Monaco Editor integration enabling real-time code-execution logic evaluation.
- **Robust Audio System**: Centralized `AudioManager` singleton executing sophisticated crossfading background music and UI sound effects without overlapping intervals.
- **Tactile UI**: Highly polished, animation-driven vanilla CSS structure utilizing organic glassy buttons, playful bounce curves, and dynamic rendering.
- **PostgreSQL Database Storage**: Prisma-managed schema with fully normalized relations extending out cleanly for V5 leaderboards and achievements.

## 🛠️ Technology Stack

**Frontend**
- Vite
- Vanilla JavaScript (ES Modules)
- Standard HTML5 / CSS3 (No Frontend Frameworks)
- Monaco Editor

**Backend**
- Node.js
- Express.js

**Database**
- PostgreSQL
- Prisma ORM

**Authentication**
- JSON Web Tokens (JWT)
- Bcrypt

**Audio**
- HTML5 Web Audio API (Vanilla Singleton)

**Deployment Ready**
- Render / Railway (Express REST API)
- Vercel / Netlify (Vite Static Build)
- Neon (Serverless Postgres)

## 🏗️ Project Architecture
```text
          [ Frontend Client ]
     (Vite / Monaco Editor / Vanilla JS)
                  ↓  (REST API / JSON / JWT)
          [ Express API Server ]
          (Node.js / Middleware)
                  ↓  (Prisma Engine)
           [ Prisma ORM ]
                  ↓  (TCP / SSL)
       [ PostgreSQL Database ]
```

## 📂 Folder Structure
```text
labyrinth-v2/
├── backend/                  # Contains the Node/Express infrastructure
│   ├── prisma/               # Prisma Database Schemas
│   ├── src/
│   │   ├── config/           # DB allocations and startup vars
│   │   ├── controllers/      # Express controllers mapping routes
│   │   ├── middleware/       # Auth guards and Request loggers
│   │   ├── routes/           # REST endpoints (auth, settings, progress)
│   │   └── server.js         # Entry node execution string
│   └── package.json          # Backend-specific packages
├── src/                      # Frontend SPA Logic
│   ├── assets/               # Audio loops and SFX
│   │   └── audio/
│   │       ├── audio-manager.js # Audio Singleton Engine
│   │       ├── music/        # BGM loops
│   │       └── sfx/          # Interactive sounds
│   ├── auth/                 # Explicit Frontend login/register controllers
│   ├── game/                 # Physics, Movement logic, and Level loading
│   ├── services/             # API data fetchers bridging backend
│   ├── ui/                   # CSS animation logic, Modal control, Navigation
│   ├── utils/                # Helper utilities and global helpers
│   └── main.js               # Primary Frontend Bootloader
├── index.html                # Unified Screen Views
├── style.css                 # Global Polish Architecture
├── package.json              # Main execution scripts
└── vite.config.js            # Build parameters
```

## 🚀 Installation

**1. Clone the repository**
```bash
git clone https://github.com/your-username/labyrinth-v2.git
cd labyrinth-v2
```

**2. Install Frontend Dependencies**
```bash
npm install
```

**3. Install Backend Dependencies**
```bash
cd backend
npm install
```

**4. Setup Environment Variables**
Inside the root directory (or `.env` in `backend/`), create configuration files explicitly tracking your connection variables:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/labyrinth"
PORT=3000
JWT_SECRET="your_secure_secret_key"
VITE_API_URL="http://localhost:3000/api"
```

**5. Initialize Prisma Database**
From the `backend` directory:
```bash
npx prisma generate
npx prisma db push
```

**6. Run Development Servers**
Start both servers simultaneously in separate terminals:
- Backend: `cd backend && npm start` (or `node src/server.js`)
- Frontend: `npm run dev` (in the root directory)

## 🔐 Environment Variables
The application exclusively requires these configurations to boot safely:
- `DATABASE_URL`: Connection string to PostgreSQL instance.
- `PORT`: Execution portal for the Backend API.
- `JWT_SECRET`: Standard string for internal auth signing.
- `VITE_API_URL`: Frontend configuration pointing to deployed backend endpoints.

## 🗄️ Database Schema
The database operates through Prisma with the following implemented architectural relations:
- **`User`**: Core profile (tracks credentials, relation nodes).
- **`Progress`**: Saves the player's core progression block indicating unlocked levels.
- **`Settings`**: Preferences for `sound`, `cheatSheet`, and future integrations.
- **`LevelProgress`**: Instanced entries scoring time taken to finish specific map components alongside star logic.

*(Also contains prepared relationships `Achievement`, `Leaderboard`, and `Statistics` configured for future expansions).*

## 🔌 API Endpoints

| Method | Endpoint | Description | Authentication Required |
| ------ | -------- | ----------- | ----------------------- |
| POST   | `/api/auth/register` | Registers a new structural user | No |
| POST   | `/api/auth/login` | Authenticates User and constructs JWT | No |
| GET    | `/api/settings` | Retrieves explicit settings configuration | Yes |
| PATCH  | `/api/settings` | Modifies active toggles (Sound, CheatSheet) | Yes |
| GET    | `/api/progress` | Retrieves the User's level progression | Yes |
| POST   | `/api/progress/update` | Updates progression state and map nodes | Yes |

## 🎵 Audio System
A pure Vanilla JS `<audio>` caching implementation managing overlapping soundboards efficiently preventing Memory Leaks without generic Framework bloat.
- **`AudioManager`**: Core Singleton Engine handling transitions.
- **SFX**: Specific UI caching (`popup-open`, `popup-close`, `click`, etc).
- **Background Music**: Mathematical Cross-fade mapping executing dynamically based entirely on active DOM Screens (`landing`, `world-map`, `gameplay`).
- **Settings Integration**: Safely bridges frontend toggles automatically locking buffers if the DB signals disabled allowing a single boolean to manage master states natively.

## 🔑 Authentication Flow
```text
[Register UI]
   ↓  POST /api/auth/register
[Express Validation & Bcrypt]
   ↓
[PostgreSQL Stores User]
   ↓
[Login UI]
   ↓  POST /api/auth/login
[JWT Minted]
   ↓
[JWT Cached in LocalStorage]
   ↓
[Protected Routes (Settings/Progress) Authorized!]
```

## 📸 Screenshots
*(Placeholder paths pending final image deployment)*

- ![Landing Page](./docs/images/landing-placeholder.png)
- ![World Map](./docs/images/worldmap-placeholder.png)
- ![Gameplay Validation](./docs/images/gameplay-placeholder.png)
- ![Settings Hub](./docs/images/settings-placeholder.png)
- ![Login Form](./docs/images/login-placeholder.png)

## 🔮 Future Improvements
1. **Leaderboard System**: Fully activating the dormant `Leaderboard` metrics schema capturing completion times and parsing competitive graphs natively.
2. **Cloud Save Analytics**: Exporting global metrics through the `Statistics` framework currently lying dormant evaluating failure rates and execution times.
3. **Achievements Engine**: Unlocking the `Achievement` schemas tracking complex algorithmic efficiencies minimizing explicit steps per level. 
4. **Interactive Syntax Highlights**: Expanding the Monaco instance adding explicit custom Python-snippet auto-completions tailored entirely to Labyrinth operations.

## 🤝 Contributing
Contributions are universally welcome! Please ensure any modifications follow Vanilla design guidelines.
1. Fork the Project.
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request.

## 📝 License
Distributed under the **MIT License**.

## 👨‍💻 Author
**Labyrinth Development Team**
*Developed specifically for Interactive Web Engine Architectures.* 
Created iteratively integrating expressive UI matrices prioritizing seamless gameplay physics inside a highly performant Single Page Application scope.
