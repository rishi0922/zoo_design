# Zoo Design Companion

A web-based design companion for the Zoo.dev (KittyCAD) API, tailored to help beginners learn CAD automation and KCL. 

## Features
- **Smart Prompt Interface**: "Intelli-Type" Context-Aware Auto-Fill for common CAD Operations.
- **Mentor Side-Panel**: Real-time prompt coaching.
- **Visual Preview**: Instant live 3D models of generated code.
- **Glassmorphism UI**: High-end responsive UI using React & Tailwind.

## Setup Instructions

1. Clone or download the project.
2. Ensure you have Node.js installed.
3. Install dependencies:
   ```bash
   npm install
   ```

### Adding your Zoo API Key

To communicate with the Zoo.dev API, you need to provide your API Key:
1. Create a `.env` file in the root of the project (next to `package.json`).
2. Add your Zoo API Key to the file using the following variable name:
   ```env
   VITE_ZOO_API_KEY="your_api_key_here"
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
   
4. Open [http://localhost:5173](http://localhost:5173) to view it in your browser.
