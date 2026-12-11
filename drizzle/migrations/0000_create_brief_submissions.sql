CREATE TABLE public.brief_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  company text NOT NULL DEFAULT '',
  interest text NOT NULL,
  budget text NOT NULL DEFAULT '',
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX brief_submissions_created_at_idx ON public.brief_submissions (created_at DESC);
GRANT ALL ON public.brief_submissions TO service_role;
ALTER TABLE public.brief_submissions ENABLE ROW LEVEL SECURITY;