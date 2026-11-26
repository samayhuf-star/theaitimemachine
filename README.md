# The AI Time Machine – Creator Program

Next.js app: creator signup (`/influencers`), personal tracking links (`/go/<code>`), private dashboard (`/dashboard/<token>`), proof form (`/influencers/proof?token=...`), admin review (`/admin`), and a conversion postback (`/api/conversion`).

Data lives in Supabase project `marketing-crew` (tables prefixed `inf_`, access only through locked-down SQL functions). Welcome emails go out through Resend.

## Run
```
npm install
cp .env.example .env.local   # fill in values
npm run dev
```

## Conversion postback
When a visitor who arrived with `?ref=CODE` signs up or buys, call:
`GET/POST /api/conversion?secret=<postback_secret>&ref=CODE&type=signup|purchase&amount=1999&order_id=ORDER123`
The secret is stored in table `inf_settings` (key `postback_secret`). The admin key (`admin_key`) opens `/admin`.
