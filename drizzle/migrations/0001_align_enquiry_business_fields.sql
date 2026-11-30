ALTER TABLE public.enquiry_submissions ADD COLUMN business_name text NOT NULL DEFAULT '', ADD COLUMN business_role text NOT NULL DEFAULT '';
ALTER TABLE public.enquiry_submissions ALTER COLUMN contact_preference SET DEFAULT '', ALTER COLUMN privacy_acknowledged SET DEFAULT false;
COMMENT ON COLUMN public.enquiry_submissions.contact_preference IS 'DEPRECATED: not collected by the official enquiry form';
COMMENT ON COLUMN public.enquiry_submissions.privacy_acknowledged IS 'DEPRECATED: not collected by the official enquiry form';