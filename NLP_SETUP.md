# NLP Integration Setup Guide

## Overview
The CAHCET Info Bot now supports Natural Language Processing (NLP) through OpenAI's GPT API. This allows the bot to understand conversational queries like:
- "Give me info about student 23502"
- "Show me CSE faculty"
- "Tell me about John"
- "Who is staff member ECE002"

## Architecture Changes

### New Files Created
1. **`src/lib/nlpService.ts`** - NLP service that communicates with OpenAI API
2. **`.env.example`** - Template for environment variables

### Updated Files
1. **`src/lib/queryParser.ts`** 
   - Added `parseQueryWithNLP()` - async function for NLP-powered parsing
   - Kept `parseQuery()` - synchronous fallback for offline mode
   - Falls back to synchronous parsing if NLP is unavailable or confidence is low

2. **`src/components/ChatBot.tsx`**
   - Updated to use async `parseQueryWithNLP()`
   - Added loading state during API calls
   - Shows loading spinner while processing queries

3. **`package.json`**
   - Added `openai` dependency (npm install openai)

## Setup Instructions

### Step 1: Get OpenAI API Key
1. Go to [OpenAI Platform](https://platform.openai.com/api-keys)
2. Sign in or create an account
3. Click on "API keys" in the sidebar
4. Click "Create new secret key"
5. Copy the generated key (keep it safe!)

### Step 2: Create `.env.local` File
Create a file named `.env.local` in the project root directory:

```bash
cd c:\Users\DELL\Documents\campus-info-bot-main
```

Create a new file `.env.local` with the following content:

```env
VITE_OPENAI_API_KEY=your_actual_api_key_here
```

Replace `your_actual_api_key_here` with your actual OpenAI API key.

### Step 3: Restart Development Server
The environment variable will be read when the server starts:

```bash
npm run dev
```

## Available Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_OPENAI_API_KEY` | Your OpenAI API key | Yes (for NLP features) |

## How It Works

### Query Processing Flow
1. User submits a query in the chatbot
2. Bot sends query to `parseQueryWithNLP()`
3. NLP service extracts intent and entities using OpenAI GPT-3.5-turbo
4. System extracts:
   - **Student Roll Numbers** (e.g., 23502)
   - **Staff IDs** (e.g., CSE001)
   - **Names** (e.g., "John")
   - **Departments** (e.g., "CSE", "ECE")
   - **Categories** (e.g., "faculty", "students")

5. Bot matches extracted info against the mock database
6. Returns appropriate student/staff profile or list

### Fallback Behavior
If NLP is unavailable (no API key, API error, etc.):
- System automatically falls back to synchronous pattern matching
- User can still use direct queries like "23502" or "CSE001"
- Bot continues to work offline

## API Pricing

OpenAI GPT-3.5-turbo is very affordable:
- **~$0.0005 per 1000 tokens** for input
- **~$0.0015 per 1000 tokens** for output
- Each simple query uses approximately 50-100 tokens
- **Rough estimate: $0.00005 - $0.00015 per query**

See [OpenAI Pricing](https://openai.com/pricing) for latest rates.

## Security Considerations

⚠️ **Important**: Using API keys in the frontend is not recommended for production.

### Why This Works for Development
- The API key is marked with `dangerouslyAllowBrowser: true`
- This is acceptable for:
  - Development/testing
  - Low-traffic internal tools
  - Educational projects

### For Production
Consider implementing:
1. **Backend API Server**
   - Proxy all NLP requests through your backend
   - Store API key in backend environment variables
   - User requests → Your Backend → OpenAI API

2. **Cloud Functions**
   - Use Vercel, AWS Lambda, or similar
   - Deploy NLP logic as serverless function
   - Frontend calls your secure endpoint

## Troubleshooting

### "OpenAI API key not configured"
- Check if `.env.local` file exists in project root
- Verify `VITE_OPENAI_API_KEY` is set correctly
- Restart the dev server after adding/modifying `.env.local`

### "I encountered an error processing your request"
- Check browser console for detailed error messages
- Verify API key is valid and has available credits
- Check OpenAI API status: https://status.openai.com

### NLP Not Working, But Roll Numbers Still Work
- This is normal - fallback is working
- Check that API key is configured
- Verify internet connection to OpenAI API

### Rate Limiting
If you get rate limit errors:
- OpenAI has rate limits by account tier
- Upgrade your OpenAI plan if needed
- Implement request throttling in production

## Testing the NLP Feature

Try these queries in the chatbot:

✅ **Working Examples:**
- "Give me info about student 23502"
- "Show me CSE students"
- "List ECE faculty"
- "Find student named John"
- "Who is staff CSE001"
- "Tell me about Electronics department"

⚙️ **Fallback Examples** (work without NLP):
- "23502"
- "CSE001"

## Advanced Configuration

### Changing AI Model
Edit `src/lib/nlpService.ts` to use different models:

```typescript
model: "gpt-4" // Change to gpt-4 for higher accuracy
// or
model: "gpt-3.5-turbo-16k" // For longer context
```

### Adjusting Temperature
Modify the temperature setting in `nlpService.ts`:
```typescript
temperature: 0.3 // Lower = more deterministic
temperature: 0.7 // Higher = more creative
```

### Custom System Prompt
Edit the system message in `parseNaturalLanguage()` to add custom instructions.

## Environment Variables Reference

### File Structure
```
project-root/
├── .env.local          ← Create this (gitignored)
├── .env.example        ← Template (version controlled)
└── .gitignore
```

### .gitignore Check
Ensure `.env.local` is in `.gitignore` to prevent accidental API key commits:

```bash
# Should be in .gitignore:
.env.local
.env.*.local
```

## Next Steps

1. ✅ Install dependencies: `npm install`
2. ✅ Create `.env.local` with OpenAI API key
3. ✅ Restart dev server: `npm run dev`
4. ✅ Test with natural language queries
5. 🔄 Deploy (see security considerations for production)

## Support

For issues or questions:
- Check OpenAI API documentation: https://platform.openai.com/docs
- Review error messages in browser console
- Verify API credentials and rate limits
