# 🚀 Quick Start Guide - AI Plan Generator Setup

## Prerequisites
- Node.js 18+ installed
- OpenAI API account
- Git (optional)

## Step 1: Get OpenAI API Key

1. Go to [OpenAI Platform](https://platform.openai.com/api-keys)
2. Sign in or create an account
3. Click "Create new secret key"
4. Copy your API key (starts with `sk-...`)

**Important:** Keep your API key secure and never commit it to version control.

## Step 2: Configure Environment Variables

1. In the project root directory, copy the example file:
   ```bash
   cp .env.local.example .env.local
   ```

2. Open `.env.local` and add your API key:
   ```env
   OPENAI_API_KEY=sk-your-actual-api-key-here
   ```

3. Save the file

## Step 3: Install Dependencies (if not already done)

```bash
npm install
```

This will install:
- `openai` - OpenAI SDK for GPT-4 integration
- All other required packages

## Step 4: Run the Development Server

```bash
npm run dev
```

The app will be available at [http://localhost:3000](http://localhost:3000)

## Step 5: Test the AI Generator

1. Navigate to [http://localhost:3000](http://localhost:3000)
2. Click "Create Your Plan"
3. Fill out the 5-step form with your fitness details
4. Click "Generate My Plan" on the final step
5. Wait for the AI to generate your personalized plan (usually 5-15 seconds)

## How It Works

### API Flow

```
User Form → Frontend Validation → API Request
                                       ↓
                        /api/generatePlan endpoint
                                       ↓
                        OpenAI GPT-4 (JSON mode)
                                       ↓
                        Structured Fitness Plan
                                       ↓
                        Display on /plan page
```

### What the AI Generates

- **Workout Plan** - Personalized exercises with sets, reps, rest periods
- **Diet Plan** - Breakfast, lunch, dinner, snacks with macros
- **Tips** - 5+ actionable fitness tips based on your goals
- **Motivation** - Inspiring message to keep you going

### API Configuration

The AI uses these settings:
- **Model:** GPT-4-turbo-preview
- **Temperature:** 0.8 (balanced creativity)
- **Max Tokens:** 3000 (comprehensive responses)
- **Response Format:** JSON object (strict structure)

## Fallback System

If the API fails or isn't configured:
- The app automatically generates a mock plan
- You'll see a browser alert with the error
- The mock plan matches your profile and is fully functional

This ensures the app always works, even without API access.

## Cost Considerations

### OpenAI Pricing (as of Dec 2024)
- GPT-4-turbo: ~$0.01 per request (depends on input/output length)
- Free tier: Limited requests
- Paid tier: Pay-as-you-go

**Estimate:** ~$1 for 100 plan generations

### Cost Optimization Tips

1. **Cache plans** - Save generated plans to avoid regeneration
2. **Rate limiting** - Limit requests per user/IP
3. **Shorter prompts** - Optimize the prompt for conciseness
4. **Use GPT-3.5** - Change model to `gpt-3.5-turbo` for lower cost

## Troubleshooting

### Error: "OpenAI API key not configured"
- Check `.env.local` exists in root directory
- Verify `OPENAI_API_KEY` is set correctly
- Restart the dev server after adding env variables

### Error: "Failed to generate fitness plan"
- Check your API key is valid
- Verify you have credits in your OpenAI account
- Check network connection
- Review browser console for detailed errors

### Plans look generic
- Ensure all form fields are filled accurately
- Add more detail in optional fields (injuries, medications)
- Try regenerating with different inputs

### API is slow
- First request may take 10-15 seconds
- Subsequent requests are usually faster
- Consider adding a loading animation (already included)

## Advanced Configuration

### Change AI Model

Edit [src/app/api/generatePlan/route.ts](src/app/api/generatePlan/route.ts):

```typescript
model: 'gpt-4-turbo-preview',  // Change to 'gpt-3.5-turbo' for faster/cheaper
temperature: 0.8,               // 0.0-2.0 (lower = more focused)
max_tokens: 3000,               // Increase for more detailed plans
```

### Customize the Prompt

The prompt is built in `buildFitnessPrompt()` function. You can:
- Add more user details
- Request specific exercise types
- Customize output format
- Add safety guidelines

### Add Alternative LLM

The API is designed for easy swapping:
1. Install SDK (e.g., `@anthropic-ai/sdk` for Claude)
2. Replace OpenAI client initialization
3. Update the API call format
4. Keep the same response structure

## Production Deployment

### Environment Variables

When deploying to Vercel/Netlify/etc:
1. Add `OPENAI_API_KEY` in the platform's environment settings
2. Never commit `.env.local` to Git
3. Add `.env.local` to `.gitignore` (already done)

### Security Considerations

- ✅ API key stored server-side only
- ✅ No key exposure to frontend
- ✅ Input validation on API route
- ⚠️ Add rate limiting for production
- ⚠️ Consider user authentication
- ⚠️ Monitor API usage and costs

## Next Steps

- [ ] Test with different user profiles
- [ ] Review generated plans for quality
- [ ] Customize the prompt for your needs
- [ ] Add request caching (Redis/localStorage)
- [ ] Implement user authentication
- [ ] Add plan refinement feature
- [ ] Integrate image generation for exercises

## Support

**Documentation:**
- [API Documentation](API_DOCUMENTATION.md)
- [OpenAI API Docs](https://platform.openai.com/docs)
- [Next.js API Routes](https://nextjs.org/docs/app/building-your-application/routing/route-handlers)

**Common Issues:**
- Check [GitHub Issues](https://github.com/grafenx07/ai-fitness-coach/issues)
- Review terminal console for errors
- Inspect Network tab in browser DevTools

---

**Ready to generate plans!** 🎉

Fill out the form and let GPT-4 create your personalized fitness journey.
