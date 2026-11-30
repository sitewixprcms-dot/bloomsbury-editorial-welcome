CREATE TABLE public.enquiry_submissions (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 created_at timestamptz NOT NULL DEFAULT now(),
 name text NOT NULL,
 email text NOT NULL,
 phone text NOT NULL DEFAULT '',
 enquiry_type text NOT NULL,
 message text NOT NULL,
 deadline text NOT NULL DEFAULT '',
 contact_preference text NOT NULL,
 privacy_acknowledged boolean NOT NULL,
 submission_key uuid NOT NULL UNIQUE
);
GRANT ALL ON public.enquiry_submissions TO service_role;
ALTER TABLE public.enquiry_submissions ENABLE ROW LEVEL SECURITY;
CREATE INDEX enquiry_submissions_email_created_idx ON public.enquiry_submissions (email, created_at DESC);