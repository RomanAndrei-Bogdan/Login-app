import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, test, expect, vi, beforeEach } from 'vitest';
import Register from './Register';
import { BrowserRouter } from 'react-router-dom';
import axios from 'axios';

vi.mock('axios');

const MockRegister = () => {
  return (
    <BrowserRouter>
      <Register />
    </BrowserRouter>
  );
};

describe('Register Component Integration Tests', () => {
  
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('TC_FE_01: Should render registration form correctly', () => {
    render(<MockRegister />);
    
    expect(screen.getByText('📝 Register')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Choose a username')).toBeInTheDocument();
  });

  test('TC_FE_02: Should validate username spaces', async () => {
    render(<MockRegister />);
    
    const userInput = screen.getByPlaceholderText('Choose a username');
    const passInput = screen.getByPlaceholderText('Min 8 chars, 1 number, 1 symbol');
    const registerBtn = screen.getByText('Sign Up');

    fireEvent.change(userInput, { target: { value: 'user spatiu' } });
    
    fireEvent.change(passInput, { target: { value: 'Parola1!' } });

    fireEvent.click(registerBtn);

    const errorMessage = await screen.findByText(/Username cannot contain spaces/i);
    expect(errorMessage).toBeInTheDocument();
  });

  test('TC_FE_03: Should validate weak password', () => {
    render(<MockRegister />);
    const userInput = screen.getByPlaceholderText('Choose a username');
    const passInput = screen.getByPlaceholderText('Min 8 chars, 1 number, 1 symbol');
    const registerBtn = screen.getByText('Sign Up');

    fireEvent.change(userInput, { target: { value: 'validUser' } });
    fireEvent.change(passInput, { target: { value: 'weak' } });
    fireEvent.click(registerBtn);

    expect(screen.getByText(/Weak password/i)).toBeInTheDocument();
  });

  test('TC_FE_04: Should handle Successful Registration', async () => {
    render(<MockRegister />);

    // Mock response
    axios.post.mockResolvedValueOnce({ data: 'User registered' });

    fireEvent.change(screen.getByPlaceholderText('Choose a username'), { target: { value: 'finalUser' } });
    fireEvent.change(screen.getByPlaceholderText('Min 8 chars, 1 number, 1 symbol'), { target: { value: 'StrongP@ss1' } });
    
    fireEvent.click(screen.getByText('Sign Up'));

    await waitFor(() => {
      expect(screen.getByText('Account created successfully! Redirecting...')).toBeInTheDocument();
    });
  });
});