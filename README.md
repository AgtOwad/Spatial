<div align="center">
  <br />
  <h1>S P A T I A L</h1>
  <p>
    <strong>Intelligent Learning Management System for Design Education</strong>
  </p>
  <p>
    React 19 &nbsp;&bull;&nbsp; TypeScript &nbsp;&bull;&nbsp; Tailwind CSS &nbsp;&bull;&nbsp; Google Gemini
  </p>
  <br />
</div>

---

## Introduction

**Spatial** represents a paradigm shift in educational technology, engineered specifically for the visual and structural demands of architecture and design curricula. By synthesizing high-fidelity interface design with context-aware Artificial Intelligence, Spatial provides a learning experience that mirrors the precision, aesthetics, and creativity of the design industry itself.

This platform moves beyond traditional Learning Management Systems (LMS) by integrating a "Soft Modern" design language with advanced generative AI, creating a unified workspace that reduces cognitive load and maximizes creative engagement.

## System Architecture

The application is built on a modern, component-driven architecture focusing on performance, type safety, and visual consistency.

| Component | Technology | Description |
|-----------|------------|-------------|
| **Core Framework** | React 19 | Leveraging the latest concurrent features for seamless rendering. |
| **Language** | TypeScript | Ensuring robust type safety and developer ergonomics. |
| **Styling Engine** | Tailwind CSS | Utility-first architecture with a custom configuration for the "Spatial" design system. |
| **Animation** | Framer Motion | Physics-based animations for fluid layout transitions and micro-interactions. |
| **Intelligence** | Google GenAI SDK | Direct integration with Gemini 2.5 Flash for real-time pedagogical assistance. |

## Core Modules

### 1. Immersive Dashboard
The command center of the application featuring a split-pane layout. It orchestrates video playback, syllabus tracking, and real-time communication without requiring page reloads. The layout utilizes CSS Grid and Flexbox to maintain responsiveness across viewports.

### 2. Context-Aware AI Tutor
Integrated directly into the learning workflow, the Chat Widget is not merely a chatbot but a context-aware teaching assistant.
- **Model**: Google Gemini 2.5 Flash
- **Role**: Configured via system instructions to act as a university-level architecture tutor.
- **Capabilities**: Explains spatial concepts, critiques design logic, and provides resource recommendations.

### 3. Cinematic Content Delivery
A custom video player implementation designed to mimic premium streaming services.
- **Features**: Custom control overlay, dynamic subtitle rendering, and progress persistence.
- **UX**: Focus mode toggles and theater-mode transitions.

### 4. Dynamic Syllabus Engine
A stateful curriculum manager that allows for:
- Real-time filtering of course modules.
- Search indexing for rapid topic retrieval.
- Visual progress tracking with persistent state across navigation.

### 5. Spatial Navigation System
A custom routing implementation using state-based view management wrapped in `AnimatePresence`. This ensures that every route change is accompanied by a smooth entrance and exit transition, maintaining the user's spatial orientation within the app.

## Design Philosophy

The **Spatial** design system is founded on three core pillars:

*   **Aesthetic Fidelity**: Utilization of `backdrop-filter`, soft gradients, and deep shadows to create a sense of depth and materiality.
*   **Typography**: Exclusive use of **Poppins**, providing a geometric yet humanist typeface that aligns with architectural sensibilities.
*   **Motion Physics**: All interactions use spring-based physics rather than linear timing functions, making the interface feel organic and responsive.

## Getting Started

To deploy this application locally:

1.  **Clone the repository**
2.  **Install dependencies** via `npm install`
3.  **Configure Environment**: Create a `.env` file and add your `API_KEY` for the Google Gemini API.
4.  **Run Development Server**: Execute `npm start`

## License

This project is distributed under the MIT License. See `LICENSE` for more information.

---
<div align="center">
  <sub>Designed & Engineered for the Future of Education</sub>
</div>
