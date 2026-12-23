# PokéWatch

A personal Pokémon watchlist tracker I built because my memory is worse than a Psyduck's and I kept forgetting which episode I watched last.

> Made purely for my own use; I'm not hosting this anywhere. If you somehow found this repo and want it too, just run it locally. Catching 'em all is hard enough without paying for cloud hosting.

## What's Inside

- 1,609 episodes, movies, web series & specials (Indigo League >>> *Horizons: Wonder Voyage*, movies, *Concierge*, *Pokétoon*, *Path to the Peak*, and more)
- Check off episodes (or entire seasons when you binge) and save watch links
- Search by name, code, or series
- Gengar-themed dark mode, because obviously

## Run It Locally

You'll need **Node.js** and **PostgreSQL**.

1. Clone & install:
   ```bash
   git clone https://github.com/rajnish326/pokewatch.git
   cd pokewatch
   npm install
   ```

2. Add a `.env` file:
   ```env
   DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/pokemon_tracker
   ```

3. Create the `pokemon_tracker` database and run this table query once:
   ```sql
   CREATE TABLE IF NOT EXISTS users (
       id UUID PRIMARY KEY,
       username TEXT UNIQUE NOT NULL,
       email TEXT UNIQUE NOT NULL,
       password TEXT NOT NULL,
       progress JSONB DEFAULT '{}'::jsonb,
       links JSONB DEFAULT '{}'::jsonb,
       created_at TIMESTAMP DEFAULT NOW()
   );
   ```

4. Start it up:
   ```bash
   npm start
   ```
   Open **http://localhost:3000** and enjoy your unnecessarily organized Pokémon binge.
