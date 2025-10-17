# Healthcare Symptom Checker

A modern, AI-powered symptom analysis application that helps users understand their symptoms and get preliminary health insights. Built with React, TypeScript, Supabase, and Google Gemini AI.

## Features

- **AI-Powered Analysis**: Uses Google Gemini to analyze symptoms and provide detailed health insights
- **Query History**: Tracks previous symptom queries per session
- **Persistent Storage**: All queries and analyses stored in Supabase PostgreSQL
- **Responsive Design**: Beautiful, mobile-friendly interface with Tailwind CSS
- **Real-time Updates**: Instant feedback with loading states and error handling
- **Medical Disclaimers**: Clear safety warnings about AI limitations

## Tech Stack

**Frontend:**
- React 18.3.1
- TypeScript 5.5.3
- Vite 5.4.2
- Tailwind CSS 3.4.1
- Lucide React (icons)

**Backend:**
- Supabase (PostgreSQL database + Edge Functions)
- Google Gemini API (AI analysis)
- Deno runtime (Edge Functions)

## Prerequisites

- Node.js 18+ and npm
- Google Gemini API key
- Supabase account (already configured)

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Get Gemini API Key

1. Visit [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key" or "Get API Key"
4. Copy the API key (starts with `AIza...`)

### 3. Configure Supabase Secrets

1. Go to [Supabase Dashboard](https://supabase.com/dashboard/project/roxybpweoemkhtkqrenb/settings/functions)
2. Navigate to: **Project Settings** → **Edge Functions** → **Secrets**
3. Click "Add new secret"
4. Add:
   - **Name:** `GEMINI_API_KEY`
   - **Value:** Your Gemini API key from step 2
5. Click "Save"
6. Wait 30-60 seconds for the secret to propagate

### 4. Run Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### 5. Test the Application

1. Enter symptoms in the text area (e.g., "fever, headache, and fatigue for 2 days")
2. Click "Analyze Symptoms"
3. View the AI-generated analysis
4. Check your query history on the right sidebar

## Environment Variables

The following environment variables are already configured in `.env`:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_SUPABASE_FUNCTIONS_URL=your_supabase_functions_url
```

**Important:** The `GEMINI_API_KEY` must be added as a Supabase Edge Function secret (not in `.env`).

## Project Structure

```
healthcare-symptom-checker/
├── src/
│   ├── components/
│   │   ├── SymptomForm.tsx          # Symptom input form with validation
│   │   ├── AnalysisResults.tsx      # Display AI analysis results
│   │   ├── QueryHistory.tsx         # Show previous symptom queries
│   │   └── SafetyDisclaimer.tsx     # Medical disclaimer component
│   ├── lib/
│   │   └── supabase.ts              # Supabase client configuration
│   ├── App.tsx                      # Main application component
│   ├── main.tsx                     # React entry point
│   └── index.css                    # Global styles
├── supabase/
│   ├── functions/
│   │   └── analyze-symptoms/
│   │       └── index.ts             # Edge Function for Gemini API
│   └── migrations/
│       └── 20251008131225_create_symptom_queries_table.sql
├── .env                             # Environment variables
├── package.json                     # Dependencies and scripts
├── vite.config.ts                   # Vite configuration
├── tailwind.config.js               # Tailwind CSS configuration
├── tsconfig.json                    # TypeScript configuration
├── QUICK-START.md                   # Fast setup guide
├── SETUP.md                         # Detailed setup documentation
└── test-api.html                    # API connection tester
```

## Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Type check without emitting
npm run typecheck

# Lint code
npm run lint
```

## Database Schema

### symptom_queries Table

| Column | Type | Description |
|--------|------|-------------|
| id | uuid | Primary key |
| session_id | text | User session identifier |
| symptoms | text | User-entered symptoms |
| analysis | jsonb | AI-generated analysis |
| created_at | timestamptz | Timestamp of query |

Row Level Security (RLS) is enabled with policies for public access.

## Edge Function

The `analyze-symptoms` Edge Function:
- Accepts POST requests with symptoms and sessionId
- Calls Google Gemini API for analysis
- Stores results in the database
- Returns structured JSON response
- Includes comprehensive error handling
- Properly configured CORS headers

### Request Format

```typescript
POST /functions/v1/analyze-symptoms
Content-Type: application/json
Authorization: Bearer [SUPABASE_ANON_KEY]

{
  "symptoms": "fever, headache, and body aches for 2 days",
  "sessionId": "session_1234567890_abc"
}
```

### Response Format

```typescript
{
  "id": "uuid",
  "symptoms": "fever, headache, and body aches for 2 days",
  "analysis": {
    "possibleConditions": [...],
    "urgencyLevel": "moderate",
    "recommendedActions": [...],
    "redFlags": [...],
    "disclaimer": "..."
  },
  "created_at": "2025-10-17T12:00:00.000Z"
}
```

## Troubleshooting

### "Failed to analyze symptoms. Check your API key."

**Cause:** Gemini API key not configured in Supabase

**Solution:**
1. Verify you added `GEMINI_API_KEY` to Supabase Edge Function secrets
2. Check for typos in the secret name (must be exactly `GEMINI_API_KEY`)
3. Ensure the API key is valid (test at Google AI Studio)
4. Wait 30-60 seconds after adding the secret
5. Hard refresh your browser (Ctrl+Shift+R)

### TypeScript Errors in VS Code

**Status:** Fixed

The `supabase/functions` folder is excluded from TypeScript checking in `tsconfig.app.json`. If you still see errors, restart VS Code.

### Network Errors

If you see CORS or connection errors:
1. Check browser console (F12) for detailed error messages
2. Verify Supabase URL is correct in `.env`
3. Confirm Edge Function is deployed (use Supabase Dashboard)
4. Try clearing browser cache

### Test API Connection

Open `test-api.html` in your browser to test the Edge Function connection independently of the React app. This helps identify if issues are with the API or frontend.

## Security & Privacy

- **Data Privacy:** All symptom data is stored securely in Supabase
- **Session Isolation:** Queries are isolated by session ID
- **RLS Policies:** Database access controlled via Row Level Security
- **No Authentication Required:** Anonymous usage for privacy
- **Medical Disclaimer:** Clear warnings about AI limitations

## Medical Disclaimer

This application is for informational purposes only and does not provide medical advice. Users should:
- Always consult healthcare professionals for medical concerns
- Seek emergency care for serious symptoms
- Not rely solely on AI analysis for health decisions
- Understand AI can make mistakes or provide incomplete information

## API Rate Limits

Google Gemini API has rate limits:
- Free tier: 60 requests per minute
- Consider implementing client-side rate limiting for production use

## Production Deployment

Before deploying to production:

1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Test production build:**
   ```bash
   npm run preview
   ```

3. **Deploy Edge Function:**
   Already deployed to Supabase

4. **Configure custom domain** (optional):
   Set up in Supabase project settings

5. **Monitor usage:**
   - Check Supabase Dashboard for database usage
   - Monitor Gemini API quota at Google Cloud Console

## Contributing

This is a demonstration project. If you'd like to extend it:

1. Add user authentication
2. Implement more sophisticated AI prompts
3. Add multi-language support
4. Create export functionality for analyses
5. Add symptom templates or suggestions
6. Implement progressive web app features

## License

MIT

## Support

For issues related to:
- **Supabase:** Check [Supabase Documentation](https://supabase.com/docs)
- **Gemini API:** Visit [Google AI Studio](https://ai.google.dev/docs)
- **React/Vite:** See [Vite Documentation](https://vitejs.dev/)

## Acknowledgments

- Google Gemini for AI capabilities
- Supabase for backend infrastructure
- React team for the framework
- Tailwind CSS for styling system
- Lucide for icon set
