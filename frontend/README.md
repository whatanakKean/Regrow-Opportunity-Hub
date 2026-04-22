# ReGrow Opportunity Hub

ReGrow is a modern, AI-powered job matching platform designed specifically for the Cambodian market. It connects talented individuals with meaningful missions in sectors like Engineering, Hospitality, Tourism, and more.

## Features

- **AI-Powered Matching:** Connect your profile skills and bio with the most relevant job opportunities using Gemini AI.
- **Interactive Map:** Visualize job locations across Cambodia (Phnom Penh, Siem Reap, Battambang) with a vibrant, detailed map.
- **Bilingual Support:** Full support for both English and Khmer (ខ្មែរ) languages.
- **Advanced Filtering:** Filter jobs by category, type (Full Time, Part Time, Contract), salary range, and location.
- **Responsive Design:** Optimized for both desktop and mobile devices.
- **Real-time Updates:** Live market data and instant search results.

## Tech Stack

- **Frontend:** React 19, Vite, TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Map:** React Leaflet with CartoDB Voyager tiles
- **AI:** Google Gemini API (@google/genai)
- **Backend:** Firebase (Authentication & Firestore)

## Local Setup

Follow these steps to run the project on your local machine:

### 1. Prerequisites

- **Node.js:** Ensure you have Node.js installed (v18 or higher recommended).
- **npm:** npm comes bundled with Node.js.

### 2. Installation

Clone the repository and install the dependencies:

```bash
# Clone the repository (if applicable)
# git clone <repository-url>
# cd <project-directory>

# Install dependencies
npm install
```

### 3. Environment Configuration

Create a `.env` file in the root directory and add your Gemini API key:

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

*Note: You can get a free Gemini API key from [Google AI Studio](https://aistudio.google.com/app/apikey).*

### 4. Firebase Configuration

The project uses Firebase for authentication and database. The configuration is stored in `firebase-applet-config.json`. If you are setting up your own Firebase project:

1. Create a project in the [Firebase Console](https://console.firebase.google.com/).
2. Enable **Authentication** (Google Provider) and **Firestore**.
3. Register a Web App and copy the configuration into `firebase-applet-config.json`.

### 5. Running the Project

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:3000`.

### 6. Building for Production

To create a production-ready build:

```bash
npm run build
```

The output will be in the `dist/` directory.

## Getting Started

1. **Login:** Use your Google account to sign in.
2. **Configure Profile:** Set up your skills and professional bio in the profile settings.
3. **Find Matches:** Click "Find My Match" to let the AI suggest the best opportunities for you.
4. **Explore:** Use the map and filters to discover missions in your preferred sectors and locations.

## Mobile Experience

The application is fully responsive. On mobile devices:
- The sidebar adjusts to a vertical layout.
- Job details open in a full-screen overlay for better readability.
- Interactive elements like the language switcher and filters are optimized for touch.

---
*Empowering growth and opportunity in Cambodia.*
