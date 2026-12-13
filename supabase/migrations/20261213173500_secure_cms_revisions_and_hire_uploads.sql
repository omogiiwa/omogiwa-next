CREATE OR REPLACE FUNCTION public.cms_restore_revision(p_revision_id uuid)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'pg_catalog', 'public', 'auth'
AS $function$
DECLARE
    v_content_id uuid;
    v_snapshot jsonb;
    v_current_status text;
    v_author_id uuid;
BEGIN
    IF NOT public.cms_can_edit() THEN
        RAISE EXCEPTION 'Not authorized to restore revisions.';
    END IF;

    SELECT r.content_id, r.snapshot
      INTO v_content_id, v_snapshot
      FROM public.content_revisions AS r
     WHERE r.id = p_revision_id;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'Revision not found.';
    END IF;

    SELECT c.status, c.author_id
      INTO v_current_status, v_author_id
      FROM public.content AS c
     WHERE c.id = v_content_id
     FOR UPDATE;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'Content not found.';
    END IF;

    IF NOT public.cms_is_admin() THEN
        IF v_author_id IS DISTINCT FROM (SELECT auth.uid()) THEN
            RAISE EXCEPTION 'Editors may restore their own content only.';
        END IF;
        IF v_current_status NOT IN ('draft', 'review')
           OR v_snapshot->>'status' NOT IN ('draft', 'review') THEN
            RAISE EXCEPTION 'Editors may restore draft or review versions only.';
        END IF;
    END IF;

    UPDATE public.content
       SET content_type = v_snapshot->>'content_type',
           title = v_snapshot->>'title',
           slug = v_snapshot->>'slug',
           excerpt = v_snapshot->>'excerpt',
           body = v_snapshot->'body',
           featured_image_path = v_snapshot->>'featured_image_path',
           status = v_snapshot->>'status',
           author_id = (v_snapshot->>'author_id')::uuid,
           published_by = (v_snapshot->>'published_by')::uuid,
           published_at = (v_snapshot->>'published_at')::timestamptz,
           seo_title = v_snapshot->>'seo_title',
           meta_description = v_snapshot->>'meta_description',
           canonical_url = v_snapshot->>'canonical_url'
     WHERE id = v_content_id;

    RETURN v_content_id;
END;
$function$;

DROP POLICY IF EXISTS cms_revisions_editor_read ON public.content_revisions;
CREATE POLICY cms_revisions_editor_read
ON public.content_revisions
FOR SELECT
TO authenticated
USING (
  (SELECT public.cms_can_edit())
  AND EXISTS (
    SELECT 1
      FROM public.content AS c
     WHERE c.id = content_revisions.content_id
       AND c.author_id = (SELECT auth.uid())
       AND c.status IN ('draft', 'review')
  )
);

REVOKE ALL ON FUNCTION public.cms_can_edit() FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.cms_is_admin() FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.is_admin() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.cms_can_edit() TO authenticated;
GRANT EXECUTE ON FUNCTION public.cms_is_admin() TO authenticated;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated;

REVOKE ALL ON FUNCTION public.cms_protect_content() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.cms_record_revision() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.rls_auto_enable() FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.cms_restore_revision(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.cms_restore_revision(uuid) TO authenticated;

UPDATE storage.buckets
   SET file_size_limit = 10485760,
       allowed_mime_types = ARRAY['application/pdf','image/jpeg','image/png','image/webp']::text[]
 WHERE id = 'hire-files';
