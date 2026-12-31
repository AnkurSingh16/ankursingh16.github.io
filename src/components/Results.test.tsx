import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Results, { clearingOrder } from './Results';

const results = {
  statement: 'Incidents went from more than 50 a month to near zero.',
  before: 50,
  context: 'At Acme',
  others: ['25+ engineers led'],
};

describe('Results', () => {
  it('says the result in words and hides the drawing from screen readers', () => {
    const { container } = render(<Results results={results} />);
    expect(screen.getByText(results.statement)).toBeInTheDocument();
    expect(screen.getByText('25+ engineers led')).toBeInTheDocument();
    expect(container.querySelector('.marks')).toHaveAttribute('aria-hidden', 'true');
  });

  it('draws one mark per incident and keeps one, because the result is near zero, not zero', () => {
    const { container } = render(<Results results={results} />);
    expect(container.querySelectorAll('.mark')).toHaveLength(50);
    expect(container.querySelectorAll('.mark--stays')).toHaveLength(1);
  });

  it('puts every mark out exactly once', () => {
    expect([...clearingOrder(50)].sort((a, b) => a - b)).toEqual(Array.from({ length: 50 }, (_, i) => i));
  });
});
