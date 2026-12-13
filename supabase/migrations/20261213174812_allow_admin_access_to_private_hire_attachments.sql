DROP POLICY IF EXISTS "Admins can download hire files" ON storage.objects;
CREATE POLICY "Admins can download hire files"
ON storage.objects
FOR SELECT
TO authenticated
USING (bucket_id = 'hire-files' AND (SELECT public.cms_is_admin()));
