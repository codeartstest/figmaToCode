import { useState, type FormEvent, type ChangeEvent } from 'react';
import { styled } from '@mui/material/styles';
import { Box, Snackbar, Alert } from '@mui/material';
import type { SxProps, Theme } from '@mui/material/styles';
import { TextField } from '../inputs/TextField';
import { Button } from '../primitives/Button';

/**
 * Nexus ContactForm — name/email/message (3 fields, NO company per Figma D17)
 * with client-side validation (required, email format). On submit: show
 * Snackbar success + reset form (no backend). FR-09, S-09.
 */

interface ContactFormValues {
  name: string;
  email: string;
  message: string;
}

interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export interface ContactFormProps {
  sx?: SxProps<Theme>;
}

const FormRoot = styled('form', { name: 'NexusContactForm' })(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(2),
  width: '100%',
}));

function validate(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};
  if (!values.name.trim()) {
    errors.name = 'Name is required';
  }
  if (!values.email.trim()) {
    errors.email = 'Email is required';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = 'Please enter a valid email address';
  }
  if (!values.message.trim()) {
    errors.message = 'Message is required';
  }
  return errors;
}

export function ContactForm({ sx }: ContactFormProps) {
  const [values, setValues] = useState<ContactFormValues>({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const updateField =
    (field: keyof ContactFormValues) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setValues((prev) => ({ ...prev, [field]: event.target.value }));
      if (errors[field]) {
        setErrors((prev) => {
          const next = { ...prev };
          delete next[field];
          return next;
        });
      }
    };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
      setValues({ name: '', email: '', message: '' });
    }
  };

  const handleClose = () => {
    setSubmitted(false);
  };

  return (
    <Box>
      <FormRoot onSubmit={handleSubmit} sx={sx}>
        <TextField
          label="Name"
          name="name"
          value={values.name}
          onChange={updateField('name')}
          error={!!errors.name}
          helperText={errors.name ?? ''}
          fullWidth
          required
        />
        <TextField
          label="Email"
          name="email"
          type="email"
          value={values.email}
          onChange={updateField('email')}
          error={!!errors.email}
          helperText={errors.email ?? ''}
          fullWidth
          required
        />
        <TextField
          label="Message"
          name="message"
          multiline
          rows={4}
          value={values.message}
          onChange={updateField('message')}
          error={!!errors.message}
          helperText={errors.message ?? ''}
          fullWidth
          required
        />
        <Button type="submit" variant="primary" fullWidth>
          Send Message
        </Button>
      </FormRoot>
      <Snackbar
        open={submitted}
        autoHideDuration={6000}
        onClose={handleClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="success" onClose={handleClose} sx={{ width: '100%' }}>
          Message sent! We&apos;ll get back to you soon.
        </Alert>
      </Snackbar>
    </Box>
  );
}