-- Luvana schema for plain PostgreSQL (no Supabase).
-- Access control lives in the app's server functions instead of row-level security.

CREATE TYPE app_role AS ENUM ('admin', 'staff', 'customer');

CREATE TABLE users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL UNIQUE CHECK (email = lower(email) AND length(email) <= 255),
  password_hash text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Only a SHA-256 hash of each session token is stored.
CREATE TABLE sessions (
  token_hash text PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at timestamptz NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX sessions_user_idx ON sessions(user_id);

CREATE TABLE user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  role app_role NOT NULL,
  UNIQUE (user_id, role)
);

CREATE TABLE profiles (
  id uuid PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  display_name text NOT NULL DEFAULT '' CHECK (length(display_name) <= 100),
  phone text NOT NULL DEFAULT '' CHECK (length(phone) <= 20),
  preferences text NOT NULL DEFAULT '' CHECK (length(preferences) <= 1000),
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Every new user gets a profile and the customer role.
-- The shop owner's email also gets the admin role.
CREATE FUNCTION on_user_created() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  INSERT INTO profiles (id) VALUES (NEW.id);
  INSERT INTO user_roles (user_id, role) VALUES (NEW.id, 'customer');
  IF NEW.email = 'lovelifeluvana@gmail.com' THEN
    INSERT INTO user_roles (user_id, role) VALUES (NEW.id, 'admin');
  END IF;
  RETURN NEW;
END $$;
CREATE TRIGGER user_created AFTER INSERT ON users
  FOR EACH ROW EXECUTE FUNCTION on_user_created();

CREATE TABLE products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL CHECK (length(slug) <= 120),
  name text NOT NULL CHECK (length(name) BETWEEN 1 AND 120),
  category text NOT NULL CHECK (category IN ('soaps', 'candles', 'gifts')),
  description text NOT NULL DEFAULT '' CHECK (length(description) <= 5000),
  image_url text NOT NULL DEFAULT '',
  price numeric(12, 2) DEFAULT 499 CHECK (price >= 0),
  stock integer NOT NULL DEFAULT 0 CHECK (stock >= 0),
  fragrance text NOT NULL DEFAULT '' CHECK (length(fragrance) <= 100),
  ingredients text NOT NULL DEFAULT '' CHECK (length(ingredients) <= 2000),
  featured boolean NOT NULL DEFAULT false,
  status text NOT NULL DEFAULT 'preview' CHECK (status IN ('preview', 'active', 'draft', 'archived')),
  created_at timestamptz NOT NULL DEFAULT now(),
  CHECK (status <> 'active' OR price IS NOT NULL)
);

CREATE TABLE site_content (
  key text PRIMARY KEY,
  value text NOT NULL CHECK (length(value) <= 10000)
);

CREATE TABLE wishlists (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  product_id uuid NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  UNIQUE (user_id, product_id)
);
CREATE INDEX wishlist_user_idx ON wishlists(user_id);

CREATE TABLE custom_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  occasion text NOT NULL CHECK (length(occasion) BETWEEN 1 AND 100),
  message text NOT NULL CHECK (length(message) BETWEEN 1 AND 2000),
  quantity integer NOT NULL CHECK (quantity BETWEEN 1 AND 1000),
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'reviewing', 'approved', 'declined', 'completed')),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX requests_user_idx ON custom_requests(user_id);
