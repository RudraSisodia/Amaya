# How to Add OpenAI API Key

## Method 1: Edit in Your IDE (Recommended)

1. **Open the file**: `web/.env.local` in your editor (Cursor/VS Code)

2. **Find this line**:
   ```
   OPENAI_API_KEY=sk-your-openai-api-key-here
   ```

3. **Replace** `sk-your-openai-api-key-here` with your actual key:
   ```
   OPENAI_API_KEY=sk-proj-abc123def456ghi789...
   ```

4. **Save the file**

5. **Restart dev server** (if running):
   - Stop with `Ctrl+C`
   - Run `npm run dev` again

---

## Method 2: Using Terminal

1. **Get your OpenAI key** from: https://platform.openai.com/api-keys

2. **Run this command** (replace YOUR_KEY with actual key):
   ```bash
   cd web
   sed -i '' 's/OPENAI_API_KEY=sk-your-openai-api-key-here/OPENAI_API_KEY=YOUR_KEY/' .env.local
   ```

Or manually edit:
   ```bash
   nano .env.local
   # or
   code .env.local
   ```

---

## Quick Copy-Paste

1. Get key from: https://platform.openai.com/api-keys
2. Open `web/.env.local`
3. Replace the placeholder line with your key
4. Save and restart dev server

**That's it!** ✅

