CREATE TABLE IF NOT EXISTS public.contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  subject text NOT NULL DEFAULT '',
  message text NOT NULL,
  company text,
  ip_hash text NOT NULL,
  email_delivery_status text NOT NULL DEFAULT 'pending'
    CHECK (email_delivery_status IN ('sent', 'failed', 'pending')),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.project_metrics (
  project_slug text PRIMARY KEY,
  views_count bigint NOT NULL DEFAULT 0,
  likes_count bigint NOT NULL DEFAULT 0,
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.rate_limit_buckets (
  key text PRIMARY KEY,
  window_start timestamptz NOT NULL DEFAULT now(),
  request_count integer NOT NULL DEFAULT 1
);

ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_metrics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.rate_limit_buckets ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read of project metrics"
  ON public.project_metrics
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE OR REPLACE FUNCTION public.check_rate_limit(
  p_key text,
  p_limit integer,
  p_window_seconds integer
)
RETURNS TABLE(allowed boolean, remaining integer, reset_at timestamptz)
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $$
DECLARE
  v_now timestamptz := now();
  v_window_start timestamptz;
  v_count integer;
BEGIN
  IF pg_catalog.current_setting('request.jwt.claim.role', true) IS DISTINCT FROM 'service_role' THEN
    RAISE EXCEPTION 'Forbidden: service_role required';
  END IF;

  INSERT INTO public.rate_limit_buckets (key, window_start, request_count)
  VALUES (p_key, v_now, 1)
  ON CONFLICT (key) DO UPDATE
  SET
    window_start = CASE
      WHEN public.rate_limit_buckets.window_start + make_interval(secs => p_window_seconds) <= v_now
        THEN v_now
      ELSE public.rate_limit_buckets.window_start
    END,
    request_count = CASE
      WHEN public.rate_limit_buckets.window_start + make_interval(secs => p_window_seconds) <= v_now
        THEN 1
      ELSE public.rate_limit_buckets.request_count + 1
    END
  RETURNING public.rate_limit_buckets.window_start, public.rate_limit_buckets.request_count
  INTO v_window_start, v_count;

  RETURN QUERY SELECT
    (v_count <= p_limit) AS allowed,
    GREATEST(0, p_limit - v_count) AS remaining,
    (v_window_start + make_interval(secs => p_window_seconds)) AS reset_at;
END;
$$;

CREATE OR REPLACE FUNCTION public.increment_project_metric(
  p_slug text,
  p_field text
)
RETURNS TABLE(project_slug text, views_count bigint, likes_count bigint)
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path = ''
AS $$
BEGIN
  IF pg_catalog.current_setting('request.jwt.claim.role', true) IS DISTINCT FROM 'service_role' THEN
    RAISE EXCEPTION 'Forbidden: service_role required';
  END IF;

  IF p_field NOT IN ('view', 'like') THEN
    RAISE EXCEPTION 'Invalid metric field: %', p_field;
  END IF;

  RETURN QUERY
  INSERT INTO public.project_metrics (project_slug, views_count, likes_count, updated_at)
  VALUES (
    p_slug,
    CASE WHEN p_field = 'view' THEN 1 ELSE 0 END,
    CASE WHEN p_field = 'like' THEN 1 ELSE 0 END,
    now()
  )
  ON CONFLICT (project_slug) DO UPDATE
  SET
    views_count = public.project_metrics.views_count + CASE WHEN p_field = 'view' THEN 1 ELSE 0 END,
    likes_count = public.project_metrics.likes_count + CASE WHEN p_field = 'like' THEN 1 ELSE 0 END,
    updated_at = now()
  RETURNING
    public.project_metrics.project_slug,
    public.project_metrics.views_count,
    public.project_metrics.likes_count;
END;
$$;

INSERT INTO public.project_metrics (project_slug, views_count, likes_count)
VALUES
  ('project-alpha', 0, 0),
  ('project-beta', 0, 0),
  ('project-gamma', 0, 0),
  ('project-delta', 0, 0)
ON CONFLICT (project_slug) DO NOTHING;
