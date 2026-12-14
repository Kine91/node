import React from 'react';
import { render, screen } from '@testing-library/react';
import Page from '../src/app/page';

describe('Page', () => {
  it('renders the practice heading', () => {
    render(<Page />);
    expect(
      screen.getByRole('heading', { name: 'Next.js interview practice' }),
    ).toBeTruthy();
  });
});
