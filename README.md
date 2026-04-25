# BrightNest: AI-Driven Multi-Agent Report Generator

BrightNest is a modern, SaaS-style web application designed to transform raw ideas into professional, corporate-grade reports. Powered by a sophisticated **AutoGen** multi-agent pipeline and **Google Gemini 2.0 Flash**, it automates the entire research, verification, and drafting process.

## 🚀 Key Features
- **SaaS-Style UI**: Clean, warm pastel aesthetic with glassmorphism and smooth animations.
- **Cinematic Pipeline Visualization**: Real-time tracking of the 6-agent AI coordination.
- **Smart PDF Export**: Automatic text-wrapping and multi-page support with bolded headings.
- **Strict Professionalism**: Reports are generated without emojis, in formal English, with structured plain-text headings.
- **History Management**: Real-time note saving and retrieval powered by Supabase.

## 🤖 The AutoGen Multi-Agent Pipeline
The core of BrightNest is its sequential multi-agent system. Each agent is a specialized specialist that handles a critical part of the report lifecycle:

1. **Manager**: Coordinates the overall pipeline and delegates tasks to ensure a smooth workflow.
2. **Research Agent**: Scours the web for source material, technical data, and citations.
3. **Summarizer**: Condenses raw research into high-impact key points and actionable insights.
4. **Fact-Checker**: Verifies all claims and statistics against reliable sources to ensure integrity.
5. **Writer**: Drafts the formal report using structured, emoji-free professional English.
6. **Reviewer**: Performs a final audit for coherence, tone, and quality before the report is finalized.

## 🛠 Tech Stack
- **Frontend**: React (Vite), Tailwind CSS, Framer Motion, Lucide Icons.
- **Backend**: Node.js (Express), Supabase (PostgreSQL).
- **AI Engine**: Google Gemini 2.0 Flash (v1beta API).
- **PDF Engine**: jsPDF.

## 📦 Setup & Installation

### 1. Clone the repository
```powershell
git clone https://github.com/SudarshanKNaik/Report_Autogen.git
cd Report_Autogen/Notegpt/notegpt
```

### 2. Install dependencies
```powershell
# Install frontend dependencies
npm install

# Install backend dependencies
cd Server
npm install
```

### 3. Configure Environment Variables
Create a `.env` file in the `Server` directory with your Supabase and Gemini credentials:
```env
SUPABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_key
GEMINI_API_KEY=your_gemini_key
PORT=5001
```

### 4. Run the Application
Start the backend:
```powershell
cd Server
node Server.js
```

Start the frontend:
```powershell
cd ..
npm run dev
```

Run the Demo Simulation (Optional):
```powershell
python run_app.py
```

## 📄 License
This project is for demonstration purposes for the AutoGen and Gemini integration.
