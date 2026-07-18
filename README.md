# EcoPulse

EcoPulse is a modern, full-stack sustainability and carbon footprint tracking platform built with Next.js 15. It bridges the gap between complex environmental metrics and everyday consumer decisions by leveraging natural language processing to log daily activities, calculate emissions, and provide actionable advisory feedback.

## Architecture & Technology Stack

The application follows clean architectural principles using Next.js App Router, Server Actions, and modular client-side state management:

- **Core Framework**: [Next.js 15](https://nextjs.org) App Router with TypeScript.
- **Styling & Design System**: Custom glassmorphism design tokens constructed on top of Tailwind CSS (`src/app/globals.css`) for responsive layouts, dark mode support, and fluid transitions.
- **State Management & Persistence**: Client-side state orchestration via React Context (`UserProvider`) with automatic persistence synchronization to local storage for offline-first responsiveness.
- **AI & NLP Intelligence**: Integrated with the Google Gemini API (`@google/generative-ai`) via secure Next.js Server Actions (`src/app/actions/gemini.ts`) to handle unstructured activity parsing, conversational coaching, scenario simulation, and receipt data extraction.
- **Data Visualization**: Recharts integration for responsive category breakdowns (`CategoryBreakdownChart`) and 7-day trend analysis (`WeeklyTrendChart`).

## Key Capabilities

### 1. Natural Language Activity Logging
Users can log daily actions using unstructured sentences such as *"I drove 15km to the grocery store"* or *"Had a vegetarian lunch today"*. The server action parses the context, classifies the entry into standard categories (Travel, Food, Energy, Shopping, Waste), and assigns precise carbon equivalent quantities (`kg CO₂`).

### 2. Gamified Progression Engine
EcoPulse introduces gamification metrics to encourage long-term user retention and consistent logging:
- **XP & Level Progression**: Every activity logged contributes experience points (`XP`), dynamically advancing the user through tiers ranging from *Seedling* and *Green Explorer* to *Planet Guardian* and *Sustainability Guru*.
- **Streak Tracking**: Automatically calculates consecutive days logged, rewarding consistency and maintaining user engagement.
- **Daily Eco Challenges**: Curated actionable tasks (e.g., eliminating standby appliance drain, utilizing reusable alternatives) that yield bonus XP upon completion.

### 3. Personal Sustainability Coach
An interactive advisory interface (`src/app/dashboard/coach`) where users can query domain-specific questions about carbon offset options, energy efficiency tips, or personalized recommendations based on their historical footprint.

### 4. Future Impact Simulator
A scenario testing tool (`src/app/dashboard/simulator`) that evaluates hypothetical behavioral shifts (such as adopting cycling 3 days a week or installing LED bulbs) and computes projected annual reductions across trees planted, car mileage avoided, and kilowatt-hours saved.

### 5. Document & Invoice Analysis
The Upload Center (`src/app/dashboard/upload`) accepts utility bills and shopping receipts in PDF or image format, extracting provider details, billing periods, and estimated emissions directly into the user's activity timeline.

## Getting Started

### Prerequisites
- Node.js 18.17 or later
- npm, pnpm, yarn, or bun

### Installation

1. Clone the repository and install dependencies:
```bash
git clone https://github.com/yourusername/ecoPulse.git
cd ecoPulse
npm install
```

2. Configure environment variables by creating a `.env.local` file in the project root:
```bash
cp .env.example .env.local # or create manually
```

Add your Google Gemini API key to `.env.local`:
```env
GEMINI_API_KEY="your_api_key_here"
```

3. Launch the development server:
```bash
npm run dev
```

Navigate to `http://localhost:3000` to access the application.

## Testing & Quality Assurance

The project maintains a comprehensive Jest and React Testing Library suite covering server actions, context providers, and user interface components.

Run the test suite:
```bash
npm test
```

Run code quality checks and static analysis:
```bash
npm run lint
```

## Project Structure

```
ecoPulse/
├── src/
│   ├── app/
│   │   ├── actions/          # Server actions for NLP and data extraction
│   │   ├── dashboard/        # Protected/user dashboard routes and subpages
│   │   ├── globals.css       # Core design tokens and color palettes
│   │   └── page.tsx          # Landing page and marketing overview
│   ├── components/
│   │   ├── dashboard/        # Recharts visualization modules
│   │   ├── layout/           # Responsive navigation bar and sidebar modules
│   │   ├── ui/               # Reusable primitive components (Cards, Buttons, Dialogs)
│   │   └── user-provider.tsx # Core state management and gamification context
├── __tests__/                # Unit and integration test suites
└── public/                   # Static assets and icons
```

## License

This project is open-source and available under the MIT License.
