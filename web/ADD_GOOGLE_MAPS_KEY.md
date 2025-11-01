# How to Add Google Maps API Key

## ✅ Quick Steps

1. **Open**: `/Users/castiel/Amaya/web/.env.local`

2. **Find this line**:
   ```
   NEXT_PUBLIC_GOOGLE_MAPS_KEY=your_google_maps_api_key_here
   ```

3. **Replace** `your_google_maps_api_key_here` with your actual Google Maps API key

4. **Save**: `Cmd+S` (Mac) or `Ctrl+S` (Windows/Linux)

5. **Restart dev server** (if running):
   ```bash
   # Stop with Ctrl+C
   npm run dev
   ```

## 🔑 Get Your Google Maps API Key

1. **Go to**: https://console.cloud.google.com/
2. **Create project** (or select existing)
3. **Enable Maps JavaScript API**:
   - Go to "APIs & Services" → "Library"
   - Search "Maps JavaScript API"
   - Click "Enable"
4. **Create API Key**:
   - Go to "APIs & Services" → "Credentials"
   - Click "Create Credentials" → "API Key"
   - Copy the key
5. **Restrict key** (recommended):
   - Click on the key to edit
   - Under "API restrictions", select "Maps JavaScript API"
   - Under "Application restrictions", add "HTTP referrers" with your domain

## 📝 Example Result

Your `.env.local` should have:
```env
NEXT_PUBLIC_GOOGLE_MAPS_KEY=AIzaSyAbc123def456ghi789...
```

## ⚠️ Important

- **Restart dev server** after adding the key
- Maps work with mock coordinates without this key, but won't show full map
- This key is public (NEXT_PUBLIC_) so it's okay to use in frontend

## ✅ Done!

After adding and restarting, maps will load fully with Google Maps.

