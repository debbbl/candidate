# 🚀 Candidate Portal Application

A complete full-stack candidate management system built with React, FastAPI, and AI-powered chatbot functionality.

## 📋 Features

- **Modern Dashboard** - Real-time stats and application tracking
- **Job Listings** - Search and filter job opportunities
- **Application Status Tracker** - Visual progress tracking through hiring stages
- **Onboarding System** - Step-by-step onboarding with progress tracking
- **AI Chatbot** - Intelligent HR assistant powered by Weaviate + Gemini
- **Responsive Design** - Works seamlessly on desktop and mobile
- **Material-UI Components** - Professional, modern interface

## 🛠️ Tech Stack

### Frontend
- **React 18** with TypeScript
- **Material-UI (MUI)** for components
- **Vite** for fast development
- **React Router** for navigation
- **Axios** for API calls

### Backend
- **FastAPI** (Python)
- **Weaviate** vector database
- **Google Gemini AI** for chatbot
- **CORS** enabled for frontend communication
- **Uvicorn** ASGI server

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v20.19+ or v22.12+)
- **Python** (v3.8+)
- **npm** or **yarn**

### Installation & Setup

#### 1. Clone the Repository
```bash
git clone <repository-url>
cd candidate-view
```

#### 2. Backend Setup
```bash
# Navigate to server directory
cd server

# Create virtual environment (recommended)
python -m venv .venv

# Activate virtual environment
# On Windows:
.venv\Scripts\activate
# On macOS/Linux:
source .venv/bin/activate

# Install Python dependencies
pip install -r requirements.txt

# Start the backend server
python run.py
```

The backend will be available at: **http://localhost:8000**

#### 3. Frontend Setup
```bash
# Navigate to frontend directory (from project root)
cd client/candidate-portal

# Install dependencies
npm install

# Start the development server
npm run dev
```

The frontend will be available at: **http://localhost:5175**

## 🎯 Quick Start Commands

### Start Both Servers

**Option 1: Manual (Recommended for development)**
```bash
# Terminal 1 - Backend
cd server
python run.py

# Terminal 2 - Frontend
cd client/candidate-portal
npm run dev
```

**Option 2: Using PowerShell (Windows)**
```powershell
# Start backend in background
Start-Process powershell -ArgumentList "-Command", "cd server; python run.py"

# Start frontend
cd client/candidate-portal
npm run dev
```

## 📱 Application URLs

- **Frontend**: http://localhost:5175
- **Backend API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs (FastAPI auto-generated)

## 🔧 Configuration

### Environment Variables
The application uses the following configuration (in `server/app/config.py`):
- `WEAVIATE_URL` - Your Weaviate cloud URL
- `WEAVIATE_API_KEY` - Weaviate API key
- `GOOGLE_API_KEY` - Google Gemini API key
- `SUPABASE_URL` - Supabase project URL
- `SUPABASE_KEY` - Supabase API key

### Frontend Configuration
API base URL is configured in `client/candidate-portal/src/api/supabase.ts`:
```typescript
const api = axios.create({
  baseURL: "http://localhost:8000/api",
});
```

## 📚 Available Scripts

### Frontend (client/candidate-portal)
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm test         # Run tests
```

### Backend (server)
```bash
python run.py                    # Start development server
uvicorn app.main:app --reload   # Alternative start command
python -m pytest               # Run tests (if configured)
```

## 🎨 Application Structure

```
candidate-view/
├── client/candidate-portal/     # React frontend
│   ├── src/
│   │   ├── components/         # Reusable UI components
│   │   ├── pages/             # Application pages
│   │   ├── api/               # API configuration
│   │   └── styles/            # Theme and styling
│   └── package.json
├── server/                     # FastAPI backend
│   ├── app/
│   │   ├── routers/           # API endpoints
│   │   ├── models/            # Data models
│   │   └── main.py            # FastAPI app
│   ├── requirements.txt
│   └── run.py
└── README.md
```

## 🔄 API Endpoints

- `GET /api/jobs` - Get job listings
- `POST /api/apply` - Submit job application
- `GET /api/status/{candidate_id}` - Get application status
- `GET /api/onboarding/{candidate_id}` - Get onboarding progress
- `GET /api/mentors` - Get mentor information
- `POST /api/chatbot` - Chat with AI assistant

## 🎯 Key Features Walkthrough

### 1. Dashboard
- Application statistics
- Quick action buttons
- Recent activity timeline
- Progress tracking

### 2. Job Listings
- Search functionality
- Department and location filters
- Detailed job cards with requirements
- One-click application

### 3. Status Tracker
- Visual stepper interface
- Progress indicators
- Detailed timeline view
- Status notifications

### 4. Onboarding
- Step-by-step progress
- Mentor assignments
- Resource links
- Completion tracking

### 5. AI Chatbot
- Real-time typing animation
- Context-aware responses
- Quick question buttons
- Professional chat interface

## 🛠️ Troubleshooting

### Common Issues

**Port conflicts:**
- Frontend runs on port 5175 (auto-assigns if 5174 is busy)
- Backend runs on port 8000
- Check if ports are available: `netstat -an | findstr :8000`

**CORS errors:**
- Ensure backend is running before frontend
- Check CORS configuration in `server/app/main.py`

**Node.js version warnings:**
- The app works with Node.js 22.1.0 despite warnings
- Consider upgrading to 22.12+ for full compatibility

**TypeScript errors:**
- Run `npm install` to ensure all dependencies are installed
- Check that `@mui/icons-material` is installed

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🎉 Enjoy!

Your candidate portal is now ready to use! Navigate to http://localhost:5175 to start exploring the application.

---

**Need help?** Check the console logs for any errors or refer to the troubleshooting section above.
