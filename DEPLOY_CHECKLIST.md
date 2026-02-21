# TravelSplit - Deployment Checklist

## Manual Steps Required

### 1. Supabase Setup (15 min)

1. Go to [supabase.com](https://supabase.com) and create new project
   - Name: `travelsplit`
   - Database password: (save securely)
   - Region: Closest to Ukraine (Frankfurt or Warsaw)

2. Run database schema
   - Go to SQL Editor
   - Copy entire contents of `supabase-schema.sql`
   - Paste and run
   - Verify: Should see tables in Table Editor

3. Enable Email Auth
   - Go to Authentication → Providers
   - Enable Email provider
   - Set "Confirm email" to OFF (for MVP)

4. Get API credentials
   - Go to Settings → API
   - Copy:
     - `Project URL` → NEXT_PUBLIC_SUPABASE_URL
     - `anon/public` key → NEXT_PUBLIC_SUPABASE_ANON_KEY

### 2. Local Environment (2 min)

1. Copy `.env.local.example` to `.env.local`
\`\`\`bash
cp .env.local.example .env.local
\`\`\`

2. Edit `.env.local` and paste Supabase credentials

3. Test locally
\`\`\`bash
npm run dev
\`\`\`

Open http://localhost:3000 - should see login page

### 3. Deploy to Vercel (5 min)

1. Push to GitHub
\`\`\`bash
git init
git add .
git commit -m "Initial commit - TravelSplit MVP"
git remote add origin https://github.com/nt-petrulio/travelsplit.git
git push -u origin main
\`\`\`

2. Go to [vercel.com](https://vercel.com)
   - Import repository
   - Select `travelsplit`
   - Add environment variables:
     - `NEXT_PUBLIC_SUPABASE_URL`
     - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - Deploy

3. Wait 2-3 minutes for deployment

4. Get live URL: `https://travelsplit-xxx.vercel.app`

### 4. Monobank Integration (Optional - 10 min)

#### How to Get Your Token:

1. Open Monobank app on phone
2. Tap Settings (⚙️)
3. Scroll to "API для особистого використання"
4. Tap "Створити новий токен"
5. **IMPORTANT:** Select "Тільки читання" (Read-only)
6. Copy the token (looks like `u12345678-AbC...`)

#### Add Token to App:

1. Open TravelSplit app
2. Go to Settings → Integrations
3. Paste Monobank token
4. Click "Connect"
5. Your transactions will auto-import (last 31 days)

**Note:** Rate limit = 1 request/60 sec. Auto-sync runs every 5 minutes.

### 5. Invite Partner (2 min)

1. Create a trip: "Thailand Trip 2026"
2. Add yourself as participant
3. Click "Invite"
4. Enter partner's email
5. They receive email with link
6. Can view expenses without signup
7. Sign up to add their own expenses

## Troubleshooting

### "Invalid API key" error
- Check `.env.local` has correct Supabase URL and anon key
- Restart dev server (`npm run dev`)

### "Row Level Security policy violation"
- Run `supabase-schema.sql` again
- Verify RLS policies are created

### Monobank sync not working
- Check token is read-only
- Wait 60 seconds between requests (rate limit)
- Check Monobank app - token still valid?

### Email signup not working
- Supabase: Authentication → Email Templates
- Customize "Confirm signup" template
- Or disable email confirmation for MVP

## Testing

### Test User Flow:
1. Sign up with email/password
2. Add asset: "Monobank UAH" (manual for now)
3. Add manual expense: 500 UAH, "Dinner", category "Food"
4. Create trip: "Test Trip"
5. Add expense to trip
6. Invite email (use your own)
7. Check email for invitation
8. Accept invitation
9. View shared expense

## Next Steps (Future)

- [ ] Add Monobank auto-sync UI
- [ ] Receipt photo upload (Cloudinary/Supabase Storage)
- [ ] Currency conversion with live rates
- [ ] Budget goals per trip
- [ ] Export to PDF
- [ ] Payment settlement within app
- [ ] Sense Bank integration (when API launches)

## Support

If stuck, check:
- Supabase dashboard logs
- Vercel deployment logs  
- Browser console (F12)

---

**Estimated Total Setup Time:** 30-40 minutes

Ready to travel! ✈️
