import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import ColourConverter from './ColourConverter';

describe('ColourConverter', () => {
  it('starts with a valid colour in every format', () => {
    render(<ColourConverter />);
    expect(screen.getByLabelText('HEX')).toHaveValue('#2563eb');
    expect(screen.getByLabelText('RGB')).toHaveValue('rgb(37, 99, 235)');
    expect(screen.getByLabelText('HSL')).toHaveValue('hsl(221, 83%, 53%)');
    expect(screen.getByRole('img', { name: 'Colour preview: #2563eb' })).toBeInTheDocument();
  });

  it('updates RGB, HSL and the preview when HEX changes', async () => {
    const user = userEvent.setup();
    render(<ColourConverter />);
    const hex = screen.getByLabelText('HEX');
    await user.clear(hex);
    await user.type(hex, '#ff0000');
    expect(hex).toHaveValue('#ff0000');
    expect(screen.getByLabelText('RGB')).toHaveValue('rgb(255, 0, 0)');
    expect(screen.getByLabelText('HSL')).toHaveValue('hsl(0, 100%, 50%)');
    expect(screen.getByRole('img', { name: 'Colour preview: #ff0000' })).toBeInTheDocument();
  });

  it('updates HEX and HSL when RGB changes', async () => {
    const user = userEvent.setup();
    render(<ColourConverter />);
    const rgb = screen.getByLabelText('RGB');
    await user.clear(rgb);
    await user.type(rgb, '0, 255, 0');
    expect(screen.getByLabelText('HEX')).toHaveValue('#00ff00');
    expect(screen.getByLabelText('HSL')).toHaveValue('hsl(120, 100%, 50%)');
  });

  it('updates HEX and RGB when HSL changes', async () => {
    const user = userEvent.setup();
    render(<ColourConverter />);
    const hsl = screen.getByLabelText('HSL');
    await user.clear(hsl);
    await user.type(hsl, 'hsl(240, 100%, 50%)');
    expect(screen.getByLabelText('HEX')).toHaveValue('#0000ff');
    expect(screen.getByLabelText('RGB')).toHaveValue('rgb(0, 0, 255)');
  });

  it('follows the colour picker', () => {
    render(<ColourConverter />);
    fireEvent.change(screen.getByLabelText('Colour picker'), { target: { value: '#00ff00' } });
    expect(screen.getByLabelText('RGB')).toHaveValue('rgb(0, 255, 0)');
    expect(screen.getByRole('img', { name: 'Colour preview: #00ff00' })).toBeInTheDocument();
  });

  it('shows validation errors without losing the last good colour', async () => {
    const user = userEvent.setup();
    render(<ColourConverter />);
    const hex = screen.getByLabelText('HEX');
    await user.clear(hex);
    await user.type(hex, 'zzz');
    expect(hex).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByRole('alert')).toHaveTextContent('Not a valid HEX colour.');
    expect(screen.getByRole('button', { name: 'Copy HEX value' })).toBeDisabled();
    expect(screen.getByLabelText('RGB')).toHaveValue('rgb(37, 99, 235)');
    expect(screen.getByRole('img', { name: 'Colour preview: #2563eb' })).toBeInTheDocument();
  });

  it('flags out-of-range RGB values and empty fields', async () => {
    const user = userEvent.setup();
    render(<ColourConverter />);
    const rgb = screen.getByLabelText('RGB');
    await user.clear(rgb);
    expect(screen.getByRole('alert')).toHaveTextContent('Enter a colour value.');
    await user.type(rgb, '300, 0, 0');
    expect(screen.getByRole('alert')).toHaveTextContent('Not a valid RGB colour.');
  });

  it('copies individual values', async () => {
    const user = userEvent.setup();
    render(<ColourConverter />);
    await user.click(screen.getByRole('button', { name: 'Copy RGB value' }));
    expect(await navigator.clipboard.readText()).toBe('rgb(37, 99, 235)');
    await user.click(screen.getByRole('button', { name: 'Copy HSL value' }));
    expect(await navigator.clipboard.readText()).toBe('hsl(221, 83%, 53%)');
  });
});
