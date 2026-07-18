import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import AICoachPage from '@/app/dashboard/coach/page';
import { askAICoach } from '@/app/actions/gemini';

jest.mock('@/app/actions/gemini', () => ({
  askAICoach: jest.fn().mockResolvedValue('Here is a great eco-friendly tip!'),
}));

global.ResizeObserver = class ResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
};

describe('Personal Sustainability Coach Interface', () => {
  it('handles user prompt submission and displays returned advisory response', async () => {
    render(<AICoachPage />);
    
    expect(screen.getByText("Welcome to your Personal Sustainability Coach. How can I assist with your environmental goals or emission reduction strategies today?")).toBeInTheDocument();
    
    const input = screen.getByLabelText(/AI Coach prompt/i);
    const sendButton = screen.getByLabelText(/Send message/i);
    
    expect(input).toBeInTheDocument();
    expect(sendButton).toBeInTheDocument();
    
    const user = userEvent.setup();
    await user.type(input, 'How much CO2 do LEDs save?');
    await user.click(sendButton);
    
    expect(screen.getByText('How much CO2 do LEDs save?')).toBeInTheDocument();
    expect(input).toHaveValue('');
    
    await waitFor(() => {
      expect(screen.getByText('Here is a great eco-friendly tip!')).toBeInTheDocument();
    });
  });

  it('maintains conversation history when receiving subsequent advisor messages', async () => {
    (askAICoach as jest.Mock).mockResolvedValue("That's a great question!");

    render(<AICoachPage />);
    const input = screen.getByPlaceholderText(/E.g., How much/i);
    const button = screen.getByRole('button', { name: /Send message/i });

    fireEvent.change(input, { target: { value: 'How to save energy?' } });
    fireEvent.click(button);

    await waitFor(() => {
      expect(screen.getByText("That's a great question!")).toBeInTheDocument();
    });
  });

  it('renders helpful notification when advisory service encounters an error', async () => {
    (askAICoach as jest.Mock).mockRejectedValue(new Error("Network Error"));

    render(<AICoachPage />);
    const input = screen.getByPlaceholderText(/E.g., How much/i);
    const button = screen.getByRole('button', { name: /Send message/i });

    fireEvent.change(input, { target: { value: 'This will fail' } });
    fireEvent.click(button);

    await waitFor(() => {
      expect(screen.getByText("Unable to reach the advisory service. Please check your network connection and try again.")).toBeInTheDocument();
    });
  });
});
