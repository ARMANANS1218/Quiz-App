# Interactive Quiz Platform

This is an interactive quiz platform built with React and Vite, styled with Material UI.

## Features
- Quiz creation and management
- Display a list of questions from a JSON file
- Multiple quiz attempts with instant feedback
- Timer-based questions (30 seconds per question)
- Final scoreboard at the end of the quiz
- Quiz attempt history
- **Bonus:** Persistence of quiz history using IndexedDB

## File Structure
interactive-quiz/ ├── public/ │ └── index.html ├── src/ │ ├── components/ │ │ ├── QuizList.jsx │ │ ├── Quiz.jsx │ │ ├── Question.jsx │ │ ├── Timer.jsx │ │ ├── Scoreboard.jsx │ │ └── History.jsx │ ├── data/ │ │ └── quizData.json │ ├── utils/ │ │ └── indexedDB.js │ ├── App.jsx │ └── main.jsx ├── package.json ├── vite.config.js └── README.md

markdown
Copy
Edit

## Getting Started

### Prerequisites
- Node.js (v14 or later)
- npm

### Installation

1. Clone the repository:
   ```bash
   git clone <repository_url>
Navigate to the project directory:
bash
Copy
Edit
cd interactive-quiz
Install dependencies:
bash
Copy
Edit
npm install
Start the development server:
bash
Copy
Edit
npm run dev
Deployment
Deploy this app on platforms like Vercel or Netlify.

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh
