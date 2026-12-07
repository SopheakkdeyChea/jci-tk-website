import { useState } from 'react';
import { submitForm } from '../api/forms';

export function useFormSubmit(kind) {
  const [state, setState] = useState({ sent: false, sending: false, preview: false, error: false });

  const send = async (event) => {
    event.preventDefault();
    if (state.sending) return;
    const data = Object.fromEntries(new FormData(event.currentTarget));
    setState((s) => ({ ...s, sending: true, error: false }));
    try {
      const { preview } = await submitForm(kind, data);
      setState({ sent: true, sending: false, preview, error: false });
    } catch {
      setState((s) => ({ ...s, sending: false, error: true }));
    }
  };

  return {
    ...state,
    editing: !state.sent,
    send,
    reset: () => setState({ sent: false, sending: false, preview: false, error: false }),
  };
}
