# TravelSplit 🌍

**Shared expense tracker with asset management for travelers**

Built for couples and groups traveling together who want to track expenses, manage shared budgets, and settle up easily.

## Features

### 1. 💰 Assets (Your Money)
- Track all your accounts (bank, crypto, cash, investments)
- Multi-currency support
- Auto-sync with Monobank API (Ukraine)
- Sense Bank integration (coming when API launches Q2-Q3 2026)

### 2. 💸 Expenses  
**Dual tracking system:**
- **Auto-imported:** Monobank transactions (read-only API)
- **Manual:** Add any expense (cash, other banks, etc.)
- **Categories:** Food, Transport, Accommodation, Entertainment, etc.
- **Country detection:** See where you spent money
- **Receipt photos:** Attach proof
- **Timeline view:** Visual spending history

### 3. ✈️ Shared Trips
- Create trips with friends/partners
- Email invitations (no account required to view)
- Add expenses to shared budget
- Flexible splitting:
  - Equal split
  - Custom amounts
  - Percentages
  - Shares
- Real-time balance tracking
- Smart settlement suggestions (minimize transactions)
- Multi-currency support per trip

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Database:** Supabase (PostgreSQL)
- **Auth:** Supabase Auth (email/password)
- **Styling:** Tailwind CSS
- **Integrations:** 
  - Monobank API (Ukraine)
  - Sense Bank API (future)

## Getting Started

### Prerequisites
- Node.js 18+
- Supabase account
- Monobank read-only API token (optional, for auto-import)

### Installation

1. Clone the repo
\`\`\`bash
git clone https://github.com/nt-petrulio/travelsplit.git
cd travelsplit
\`\`\`

2. Install dependencies
\`\`\`bash
npm install
\`\`\`

3. Set up environment variables
\`\`\`bash
cp .env.local.example .env.local
\`\`\`

Edit `.env.local` and add your Supabase credentials:
\`\`\`
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
\`\`\`

4. Set up Supabase database
- Create a new Supabase project
- Run the schema in `supabase-schema.sql` in the SQL Editor
- Enable Row Level Security policies

5. Run the development server
\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000)

## Monobank Integration

### Getting Your API Token

1. Open Monobank app
2. Go to Settings → API Token
3. Create a new **read-only** token
4. Copy and paste into TravelSplit app settings
5. Your transactions will auto-sync

**Security:** Token is encrypted and stored in Supabase. Read-only = cannot make payments.

## Database Schema

See `supabase-schema.sql` for the complete schema with:
- Profiles (users)
- Assets (accounts)
- Categories (expense categories)
- Expenses (auto + manual)
- Trips (shared groups)
- Trip participants
- Expense splits
- Settlements
- Invitations

## Roadmap

### MVP (Week 1) ✅
- [x] Auth (email/password)
- [x] Assets management
- [x] Manual expense entry
- [x] Monobank auto-import
- [x] Shared trips
- [x] Expense splitting
- [x] Balance tracking

### Future Features
- [ ] Receipt OCR (auto-extract amount/merchant)
- [ ] Recurring expenses
- [ ] Budget goals per trip
- [ ] Currency conversion with live rates
- [ ] Export to PDF/CSV
- [ ] Payment integration (settle within app)
- [ ] Sense Bank API (when available)
- [ ] iOS/Android mobile apps
- [ ] Push notifications
- [ ] WhatsApp/Telegram bot integration

## API Integration Notes

### Monobank API
- **Docs:** https://api.monobank.ua/docs/
- **Rate limits:** 1 request/60 sec for personal API
- **Endpoints used:**
  - `GET /personal/client-info` - User info
  - `GET /personal/statement/{account}/{from}/{to}` - Transactions
- **MCC codes:** Auto-categorize by merchant category

### Sense Bank API (Future)
- **Status:** Not available yet (Open Banking implementation in progress)
- **Expected:** Q2-Q3 2026
- **Standard:** Berlin Group NextGenPSD2
- **See:** `sense-bank-api-research.md` for full details

## Contributing

1. Fork the repo
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License - see LICENSE file

## Support

- **Issues:** https://github.com/nt-petrulio/travelsplit/issues
- **Email:** support@travelsplit.app (TBD)

---

Built with ❤️ for travelers by Petrulio
