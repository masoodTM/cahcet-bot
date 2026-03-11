# NLP Debugging & Troubleshooting Guide

## Issues Fixed

### 1. ✅ Exposed API Key in `.env.example`
**Problem**: The actual OpenAI API key was committed to `.env.example`  
**Fix**: Removed and replaced with template placeholder  
**Action Required**: Your API key may be compromised - consider regenerating it:
1. Go to https://platform.openai.com/api-keys
2. Delete the old key
3. Create a new one
4. Update your `.env.local` file with the new key

### 2. ✅ JSON Parsing Issues
**Problem**: OpenAI sometimes wraps JSON in markdown code blocks, causing parse failures  
**Fix**: Enhanced JSON parsing to:
- Detect and extract JSON from markdown (```json...```)
- Remove extra text before/after JSON
- Better error logging

### 3. ✅ Low Confidence Threshold
**Problem**: Confidence threshold was too strict (0.6), causing fallback to pattern matching  
**Fix**: Lowered threshold to 0.4 for better NLP usage

### 4. ✅ Better Error Logging
**Problem**: Hard to debug when NLP fails  
**Fix**: Added console logging to see:
- Raw NLP responses
- Extracted intent and confidence
- JSON parsing errors

---

## How to Debug NLP Issues

### Step 1: Open Browser Console
1. Press `F12` in your browser
2. Go to the "Console" tab
3. You'll see debug messages for each query

### Step 2: Look for These Messages

**Success Example:**
```
NLP Intent extracted: {
  type: "student",
  rollNo: "23502",
  confidence: 0.95,
  ...
}
```

**Failure Example:**
```
Failed to parse JSON from OpenAI: invalid response text
Error parsing natural language: SyntaxError...
```

### Step 3: Common Issues & Solutions

| Issue | Message | Solution |
|-------|---------|----------|
| API Key Missing | "OpenAI API key not configured" | Add `VITE_OPENAI_API_KEY` to `.env.local` |
| Invalid API Key | "401 Unauthorized" | Check API key validity |
| Quota Exceeded | "Rate limit exceeded" | Check OpenAI account balance |
| JSON Parse Error | "Failed to parse JSON" | Likely OpenAI API issue, try again |
| Model Error | "model not found" or "gpt-3.5-turbo invalid" | Check model name in code |

---

## Testing NLP Step-by-Step

### Test 1: Basic Student Lookup
1. Open the chatbot
2. Type: `Give me info about student 23502`
3. **Check Console** for:
   - `NLP Intent extracted:` message
   - `type: "student"` and `rollNo: "23502"`
   - `confidence: 0.9+`
4. **Expected Result**: Student profile displays

### Test 2: Department Listing
1. Type: `Show CSE students`
2. **Check Console** for:
   - `type: "department"` and `department: "CSE"`
   - `category: "students"`
3. **Expected Result**: List of CSE students

### Test 3: Staff Lookup
1. Type: `Tell me about CSE001`
2. **Check Console** for:
   - `type: "staff"` and `staffId: "CSE001"`
3. **Expected Result**: Staff profile displays

### Test 4: Name Search
1. Type: `Who is Priya`
2. **Check Console** for:
   - `name: "Priya"` in extracted info
3. **Expected Result**: Student profile displays

### Test 5: Fallback Mode
1. Add `// ` before `VITE_OPENAI_API_KEY` in `.env.local` to disable it
2. Restart server: `npm run dev`
3. Type: `23502`
4. **Check Console** for:
   - "Using fallback parsing" message
5. **Expected Result**: Student profile still displays (pattern matching working)

---

## NLP Configuration Tuning

### Adjust Temperature (Creativity vs Consistency)
Edit `src/lib/nlpService.ts`:

```typescript
temperature: 0.1,  // More consistent, deterministic (current - recommended)
temperature: 0.3,  // Balanced
temperature: 0.7,  // More creative, might miss some patterns
```

Lower temperature = more reliable for structured extraction

### Adjust Max Tokens
```typescript
max_tokens: 300,  // Current - allows for detailed responses
max_tokens: 150,  // Faster, cheaper, shorter responses
max_tokens: 500,  // Slower, costly, more detailed
```

### Adjust Confidence Threshold
Edit `src/lib/queryParser.ts`:

```typescript
// Student lookup confidence requirement
intent.confidence > 0.4  // More lenient (current)
intent.confidence > 0.6  // More strict
```

---

## Performance Monitoring

### Response Time Expectations
- **First request**: 1-2 seconds (API cold start)
- **Subsequent requests**: 0.5-1 second (API warm)
- **With network latency**: +0.5-1 second

### Cost Monitoring
OpenAI provides usage dashboard:
1. Go to https://platform.openai.com/account/usage/overview
2. Check current month's usage
3. View cost breakdown by model

**Rough estimates:**
- 100 queries = ~$0.005 - $0.015
- 1000 queries = ~$0.05 - $0.15
- 10,000 queries = ~$0.50 - $1.50

---

## Network & CORS Issues

### If You See CORS Errors
OpenAI API should allow browser requests. If you see:
```
Access to XMLHttpRequest blocked by CORS...
```

**Solution**: 
- Ensure `dangerouslyAllowBrowser: true` is set in nlpService.ts
- Restart the dev server
- Clear browser cache (Ctrl+Shift+Delete)

### If You See Network Timeouts
```
Error: ECONNREFUSED or timeout
```

**Check**:
- Internet connection
- OpenAI API status: https://status.openai.com
- API key validity
- Try again (transient network issues)

---

## Backend API Option (For Production)

If you want to avoid exposing the API key in frontend:

### Option 1: Vercel Function
```javascript
// api/nlp.js
import OpenAI from "openai";

export default async function handler(req, res) {
  const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY, // Server-side only
  });
  
  const response = await client.chat.completions.create({...});
  res.json(response);
}
```

### Option 2: Express Backend
```javascript
// backend/routes/nlp.js
app.post('/api/nlp', async (req, res) => {
  const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });
  
  const result = await client.chat.completions.create({...});
  res.json(result);
});
```

Then update `src/lib/nlpService.ts` to call your backend instead of OpenAI directly.

---

## Advanced Debugging

### Enable Verbose Logging
Add this to `src/lib/nlpService.ts`:

```typescript
console.log("Query input:", query);
console.log("OpenAI request:", {
  model: "gpt-3.5-turbo",
  messages: [...],
  temperature: 0.1,
});
console.log("OpenAI response:", response);
console.log("Parsed JSON:", parsed);
```

### Test API Directly
```bash
curl https://api.openai.com/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "gpt-3.5-turbo",
    "messages": [{"role": "user", "content": "Hello"}]
  }'
```

### Monitor Requests (Browser DevTools)
1. Open DevTools (F12)
2. Go to Network tab
3. Type a query in the chatbot
4. Look for requests to `api.openai.com`
5. Check:
   - Status: 200 (success), 401 (auth error), 429 (rate limit)
   - Request headers (Authorization)
   - Response body (for errors)

---

## Frequently Asked Questions

**Q: Why is it using fallback instead of NLP?**  
A: Check console for error message. Likely causes:
- API key not set or invalid
- JSON parse error
- API quota exceeded
- Network timeout

**Q: Why is NLP slow?**  
A: OpenAI API requests take time. Normal latency: 0.5-2 seconds

**Q: Can I use a different AI model?**  
A: Yes! Change `model: "gpt-3.5-turbo"` to `"gpt-4"` in nlpService.ts (slower, more expensive)

**Q: Is my API key safe?**  
A: Currently exposed in frontend. For production, use backend API proxy.

**Q: How do I disable NLP temporarily?**  
A: Comment out `VITE_OPENAI_API_KEY` in `.env.local` and restart server.

---

## Still Having Issues?

1. **Check browser console** for specific error messages
2. **Check OpenAI status**: https://status.openai.com
3. **Verify API key**: https://platform.openai.com/api-keys
4. **Check usage/billing**: https://platform.openai.com/account/usage/overview
5. **Test with simpler queries**: Start with "23502" instead of complex natural language
6. **Review NLP_SETUP.md** for setup verification

---

## Quick Reference: Files Modified

| File | Change |
|------|--------|
| `.env.example` | Removed exposed API key |
| `src/lib/nlpService.ts` | Better JSON parsing, improved system prompt, lower temperature, logging |
| `src/lib/queryParser.ts` | Confidence threshold 0.6→0.4, added debug logging |

All changes maintain backward compatibility with pattern matching fallback.
