# How to Add OpenAI API Key

## ✅ Quick Steps

1. **Open the file**: `web/.env.local`

2. **Add this line** (replace `sk-your-openai-api-key-here` with your actual key):
   ```env
   OPENAI_API_KEY=sk-your-openai-api-key-here
   ```

3. **Get your OpenAI API key**:
   - Go to: https://platform.openai.com/api-keys
   - Sign in or create account
   - Click "Create new secret key"
   - Copy the key (starts with `sk-`)

4. **Restart dev server** (if running):
   ```bash
   # Stop current server (Ctrl+C)
   npm run dev
   ```

## 📝 Example

Your `.env.local` should look like:
```env
NEXT_PUBLIC_SUPABASE_URL=https://gjmhxmcgrpomhlnpyjgm.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGci...

OPENAI_API_KEY=sk-proj-abc123def456...
```

## ⚠️ Important

- **Never commit** `.env.local` to git (it's in .gitignore)
- **Keep your key secret** - don't share it publicly
- **Restart dev server** after adding the key

## ✅ Done!

After adding the key and restarting, AI features will work in your demo.

