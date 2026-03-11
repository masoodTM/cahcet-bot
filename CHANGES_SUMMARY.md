# CAHCET Bot - NLP Enhancement Summary

## Changes Made

### 🎯 Objective
Enable the chatbot to understand natural language queries like "Give me info about student 23502" instead of requiring exact roll numbers or faculty codes.

---

## 📋 Files Modified

### 1. **src/lib/nlpService.ts** (NEW)
**Purpose**: NLP service for understanding natural language queries

**Features**:
- Uses OpenAI GPT-3.5-turbo model
- Extracts intent and entities from user queries
- Supports browser-based API calls
- Graceful fallback if API unavailable

**Key Functions**:
- `parseNaturalLanguage(query)` - Async function to parse queries with NLP
- `isNLPAvailable()` - Check if OpenAI API is configured

**Dependencies**: 
- `openai` package

---

### 2. **src/lib/queryParser.ts** (MODIFIED)
**Changes**:
- Added `parseQueryWithNLP(query)` - New async function for NLP parsing
- Kept original `parseQuery(query)` - Synchronous fallback
- NLP parser intelligently extracts:
  - Student roll numbers
  - Staff IDs  
  - Department listings
  - Name searches
  - Natural language greetings

**New Imports**:
```typescript
import { parseNaturalLanguage, isNLPAvailable, type QueryIntent } from "./nlpService";
```

**Behavior**:
- ✅ Tries NLP if API key is configured
- ✅ Falls back to pattern matching if NLP fails
- ✅ Works offline without API key

---

### 3. **src/components/ChatBot.tsx** (MODIFIED)
**Changes**:
- Updated imports to use `parseQueryWithNLP`
- Made `handleSend` async
- Added loading state during API calls
- Shows spinning loader while processing

**New Features**:
- `isLoading` state for tracking API calls
- Disabled input while loading
- Error handling with user-friendly messages
- Updated greeting message to mention natural language support

**User Flow**:
1. User types query
2. Input is disabled, spinner shows
3. Query sent to NLP service
4. Response displayed when ready

---

### 4. **.env.example** (NEW)
**Purpose**: Template for environment variables

**Content**:
```env
VITE_OPENAI_API_KEY=your_openai_api_key_here
```

---

### 5. **package.json** (MODIFIED)
**Changes**:
- Added `openai` dependency (v4.x)

**Installation**:
```bash
npm install openai
```

---

## 🔧 Environment Setup

### Required Actions
1. Create `.env.local` in project root
2. Add your OpenAI API key:
   ```env
   VITE_OPENAI_API_KEY=sk-your-key-here
   ```

### Get API Key
- Visit: https://platform.openai.com/api-keys
- Create new secret key
- Copy and paste into `.env.local`

### Verify Setup
- Restart dev server: `npm run dev`
- Test chat with: "Give me info about student 23502"

---

## 📊 Query Examples Now Supported

### Before (Pattern Matching Only)
❌ "Give me info about student 23502"  
✅ "23502"  
✅ "CSE001"

### After (NLP + Pattern Matching)
✅ "Give me info about student 23502"  
✅ "Show me CSE students"  
✅ "List all ECE faculty"  
✅ "Who is John?"  
✅ "Tell me about staff CSE001"  
✅ "23502" (still works)  
✅ "CSE001" (still works)

---

## 🏗️ Architecture Overview

```
User Query
    ↓
ChatBot.tsx (handleSend)
    ↓
parseQueryWithNLP()
    ├─→ Check if NLP available
    ├─→ Send to nlpService.ts
    ├─→ OpenAI API extracts intent/entities
    ├─→ Match against mockData.ts
    ↓
Display Results
    ├─→ Student Card
    ├─→ Staff Card
    ├─→ Student List
    ├─→ Staff List
    └─→ Error Message
```

---

## 🔒 Security Notes

### Current Setup (Development)
- API key stored in `.env.local`
- Frontend makes direct API calls
- Acceptable for:
  - Development/testing
  - Low-traffic internal tools
  - Educational projects

### Production Recommendations
- Create backend API to proxy NLP requests
- Store API key on server
- Never expose API key in frontend
- Consider rate limiting and authentication

---

## 💰 Cost Estimate

**OpenAI GPT-3.5-turbo Pricing**:
- Input: ~$0.0005 per 1000 tokens
- Output: ~$0.0015 per 1000 tokens
- Per query: ~$0.00005 - $0.00015

**Example**:
- 1000 queries/day = ~$0.05-$0.15/day
- Very affordable for small deployment

See: https://openai.com/pricing

---

## ⚙️ Configuration Options

### Model Selection
Edit `src/lib/nlpService.ts`:
```typescript
model: "gpt-3.5-turbo"  // Fast, cheap (current)
model: "gpt-4"         // Smarter, slower, expensive
```

### Temperature Adjustment
```typescript
temperature: 0.3  // More deterministic (current)
temperature: 0.7  // More creative
```

---

## 🧪 Testing

### Manual Testing
1. Start server: `npm run dev`
2. Open chatbot bottom-right corner
3. Test queries:
   - "Give me info about student 23502"
   - "Show CSE students"
   - "Who is John"
   - "List all staff"

### Offline Testing
- Remove/comment out `VITE_OPENAI_API_KEY` in `.env.local`
- Bot will use fallback pattern matching
- Queries like "23502" and "CSE001" still work

---

## 📝 Implementation Checklist

- [x] Install OpenAI package
- [x] Create NLP service (nlpService.ts)
- [x] Update query parser with async support
- [x] Update ChatBot component for async handling
- [x] Add loading state UI
- [x] Create environment variable template
- [x] Write comprehensive setup documentation
- [x] Handle errors gracefully
- [x] Maintain backward compatibility (fallback)

---

## 🚀 Next Steps (Optional Enhancements)

1. **Backend API** - Secure API key, better for production
2. **Caching** - Cache common queries for faster response
3. **Analytics** - Track which queries users ask
4. **Custom Training** - Fine-tune model with your domain
5. **Multi-language** - Support queries in different languages
6. **Voice Input** - Add speech-to-text capability
7. **Context Memory** - Remember conversation history

---

## 📚 Documentation

See [NLP_SETUP.md](./NLP_SETUP.md) for:
- Detailed setup instructions
- Troubleshooting guide
- Advanced configuration
- Security considerations
- API pricing details

---

## 🆘 Troubleshooting

| Issue | Solution |
|-------|----------|
| "API key not configured" | Create `.env.local` with `VITE_OPENAI_API_KEY` |
| NLP not working | Check browser console, verify API key |
| Queries not understood | Try natural language instead of just numbers |
| Rate limit errors | Check OpenAI account credits and limits |
| Slow responses | Normal for API calls; consider caching |

---

## 📞 Support

- OpenAI Docs: https://platform.openai.com/docs
- API Status: https://status.openai.com
- Check browser console for detailed errors
