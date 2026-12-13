CREATE INDEX IF NOT EXISTS content_published_by_idx ON public.content (published_by);
CREATE INDEX IF NOT EXISTS content_revisions_edited_by_idx ON public.content_revisions (edited_by);
DROP POLICY IF EXISTS "Users can view their own admin profile" ON public.admin_profiles;
CREATE POLICY "Users can view their own admin profile"
ON public.admin_profiles
FOR SELECT
TO authenticated
USING ((SELECT auth.uid()) = id);
