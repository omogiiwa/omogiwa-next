DROP POLICY IF EXISTS "Anyone can upload hire files" ON storage.objects;
CREATE POLICY "Anyone can upload hire files"
ON storage.objects
FOR INSERT
TO anon, authenticated
WITH CHECK (
  bucket_id = 'hire-files'
  AND name ~ '^[0-9]{10,}-[0-9a-fA-F-]{36}-[a-z0-9._-]{1,180}$'
  AND (metadata->>'mimetype') IN ('application/pdf','image/jpeg','image/png','image/webp')
  AND (metadata->>'size') ~ '^[0-9]+$'
  AND (metadata->>'size')::bigint BETWEEN 1 AND 10485760
);