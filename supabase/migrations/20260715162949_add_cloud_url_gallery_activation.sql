/*
# Add cloud_url to apps, activation_code to subscriptions, and create gallery_images table

## Changes

### 1. ALTER `apps` table
- Add `cloud_url` (text, nullable) — link to the cloud/web version of the app

### 2. ALTER `subscriptions` table
- Add `activation_code` (text, nullable) — license/activation code for the subscription

### 3. CREATE `gallery_images` table
- `id` (uuid, PK)
- `title` (text) — image caption
- `description` (text) — optional description
- `image_url` (text, not null) — URL to image
- `category` (text) — optional grouping
- `sort_order` (integer, default 0)
- `is_published` (boolean, default true)
- `created_at` (timestamptz)

### Security
- `gallery_images` RLS enabled
- Public (anon + authenticated) can read published images
- Authenticated (admin) can do full CRUD

### Notes
1. All ALTERs use IF NOT EXISTS to be idempotent
2. No data is lost — only additive changes
*/

-- Add cloud_url to apps
ALTER TABLE apps ADD COLUMN IF NOT EXISTS cloud_url text;

-- Add activation_code to subscriptions
ALTER TABLE subscriptions ADD COLUMN IF NOT EXISTS activation_code text;

-- Create gallery_images table
CREATE TABLE IF NOT EXISTS gallery_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text,
  description text,
  image_url text NOT NULL,
  category text,
  sort_order integer DEFAULT 0,
  is_published boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE gallery_images ENABLE ROW LEVEL SECURITY;

-- Public can read published gallery images
DROP POLICY IF EXISTS "public_read_published_gallery" ON gallery_images;
CREATE POLICY "public_read_published_gallery" ON gallery_images FOR SELECT
  TO anon, authenticated USING (is_published = true);

-- Admin can read all
DROP POLICY IF EXISTS "admin_read_all_gallery" ON gallery_images;
CREATE POLICY "admin_read_all_gallery" ON gallery_images FOR SELECT
  TO authenticated USING (true);

-- Admin can insert
DROP POLICY IF EXISTS "admin_insert_gallery" ON gallery_images;
CREATE POLICY "admin_insert_gallery" ON gallery_images FOR INSERT
  TO authenticated WITH CHECK (true);

-- Admin can update
DROP POLICY IF EXISTS "admin_update_gallery" ON gallery_images;
CREATE POLICY "admin_update_gallery" ON gallery_images FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

-- Admin can delete
DROP POLICY IF EXISTS "admin_delete_gallery" ON gallery_images;
CREATE POLICY "admin_delete_gallery" ON gallery_images FOR DELETE
  TO authenticated USING (true);

CREATE INDEX IF NOT EXISTS idx_gallery_published_sort ON gallery_images(is_published, sort_order);

-- Seed a few sample gallery images
INSERT INTO gallery_images (title, description, image_url, category, sort_order, is_published)
VALUES
  ('لوحة التحكم الرئيسية', 'واجهة لوحة التحكم لتطبيق الإدارة المتكاملة', 'https://images.pexels.com/photos/3183198/pexels-photo-3183198.jpeg?auto=compress&cs=tinysrgb&w=800', 'التطبيقات', 1, true),
  ('تقارير المبيعات', 'تقارير لحظية ورسوم بيانية تفاعلية', 'https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg?auto=compress&cs=tinysrgb&w=800', 'التطبيقات', 2, true),
  ('تطبيق الموبايل', 'واجهة تطبيق نقاط البيع على الموبايل', 'https://images.pexels.com/photos/1813466/pexels-photo-1813466.jpeg?auto=compress&cs=tinysrgb&w=800', 'التطبيقات', 3, true),
  ('إدارة المخزون', 'نظام إدارة المخزون المتكامل', 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800', 'التطبيقات', 4, true)
ON CONFLICT DO NOTHING;
