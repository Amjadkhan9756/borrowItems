// @vitest-environment jsdom

import axios, { AxiosHeaders, type AxiosResponse } from 'axios';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import Register from '../src/pages/Register';

vi.mock('axios', async (importOriginal) => {
  const actual = await importOriginal<typeof import('axios')>();

  return {
    ...actual,
    default: {
      ...actual.default,
      post: vi.fn(),
      isAxiosError: vi.fn((error: { isAxiosError?: boolean } | null) => error?.isAxiosError === true),
    },
  };
});

const createRegistrationResponse = (token: string): AxiosResponse<{ token: string }> => ({
  data: { token },
  status: 201,
  statusText: 'Created',
  headers: new AxiosHeaders(),
  config: { headers: new AxiosHeaders() },
});

const fillField = (label: string, value: string) => {
  fireEvent.change(screen.getByLabelText(label), { target: { value } });
};

const submitRegistration = () => {
  const button = screen.getByRole('button', { name: 'Create account' });
  fireEvent.submit(button.closest('form')!);
};

describe('registration form', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(cleanup);

  it('rejects a password without a letter before sending a request', () => {
    render(<Register />);

    fillField('Full name', 'Alex User');
    fillField('Email address', 'alex@example.com');
    fillField('Phone number', '5551234567');
    fillField('Password', '12345678');
    submitRegistration();

    expect(screen.getByRole('alert').textContent).toContain(
      'Use at least 8 characters and include at least one letter',
    );
    expect(axios.post).not.toHaveBeenCalled();
  });

  it('sends registration details and passes the returned token to the callback', async () => {
    const onAuthenticated = vi.fn();
    vi.mocked(axios.post).mockResolvedValue(createRegistrationResponse('registration-token'));
    render(<Register onAuthenticated={onAuthenticated} />);

    fillField('Full name', 'Alex User');
    fillField('Email address', 'alex@example.com');
    fillField('Phone number', '5551234567');
    fillField('Password', 'password123');
    submitRegistration();

    await waitFor(() => {
      expect(axios.post).toHaveBeenCalledWith('/auth/api/register', {
        name: 'Alex User',
        email: 'alex@example.com',
        password: 'password123',
        number: '5551234567',
      });
    });
    expect(onAuthenticated).toHaveBeenCalledWith('registration-token');
  });

  it('shows the server error when registration fails', async () => {
    vi.mocked(axios.post).mockRejectedValue({
      isAxiosError: true,
      response: { data: { message: 'User already exists' } },
    });
    render(<Register />);

    fillField('Full name', 'Alex User');
    fillField('Email address', 'alex@example.com');
    fillField('Phone number', '5551234567');
    fillField('Password', 'password123');
    submitRegistration();

    expect((await screen.findByRole('alert')).textContent).toContain('User already exists');
  });
});
