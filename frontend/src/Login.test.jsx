import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, test, expect, vi, beforeEach } from 'vitest';
import Login from './Login';
import { BrowserRouter } from 'react-router-dom';
import axios from 'axios';

vi.mock('axios');

const MockLogin = () => {
  return (
    <BrowserRouter>
      <Login />
    </BrowserRouter>
  );
};

describe('Login Component Integration Tests', () => {

  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('TC_FE_05: Should render login form', () => {
    render(<MockLogin />);
    expect(screen.getByText('🔐 Login')).toBeInTheDocument();
  });

  test('TC_FE_06: Should display error on Invalid Credentials (401)', async () => {
    render(<MockLogin />);

    axios.post.mockRejectedValueOnce({
      response: { status: 401 }
    });

    fireEvent.change(screen.getByLabelText('Username'), { target: { value: 'gigi' } });
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'wrongPass' } });
    
    fireEvent.click(screen.getByText('Log In'));

    await waitFor(() => {
        expect(screen.getByText('Invalid username or password!')).toBeInTheDocument();
    });
  });

  test('TC_FE_07: Should handle Successful Login', async () => {
    render(<MockLogin />);

    axios.post.mockResolvedValueOnce({ data: { token: 'fake-token' } });

    fireEvent.change(screen.getByLabelText('Username'), { target: { value: 'boss' } });
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'secret' } });
    
    fireEvent.click(screen.getByText('Log In'));

    await waitFor(() => {
        expect(screen.getByText('Login successful! Redirecting...')).toBeInTheDocument();
    });
  });
});