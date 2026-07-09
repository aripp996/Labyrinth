# Feature Implementation Rules

Before implementing any feature:

Understand the existing architecture.

Understand related modules.

Check whether similar functionality already exists.

---

# Never

Rewrite working code.

Duplicate functionality.

Break backward compatibility.

Mix responsibilities.

Introduce unnecessary libraries.

---

# Always

Reuse existing modules.

Write scalable code.

Follow project architecture.

Maintain consistent coding style.

---

# Implementation Workflow

1. Analyze current implementation.

2. Identify affected modules.

3. Explain the solution.

4. Mention possible side effects.

5. Implement.

6. Review.

---

# File Modification

Modify only necessary files.

Avoid touching unrelated modules.

---

# UI Features

Improve existing UI.

Do not redesign unless requested.

---

# New Modules

Every new feature should be isolated.

Examples

Audio

audio.js

Achievement

achievement.js

Leaderboard

leaderboard.js

Hint System

hint.js

Analytics

analytics.js

Avoid creating giant utility files.

---

# Testing

After implementing

Review architecture.

Review performance.

Review readability.

Review maintainability.