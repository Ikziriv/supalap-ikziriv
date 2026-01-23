import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Hero from '../components/Hero';

describe('Hero', () => {
    it('renders main headline', () => {
        render(<Hero />);
        expect(screen.getByText('We Build')).toBeInTheDocument();
        expect(screen.getByText('SupalapCreative')).toBeInTheDocument();
    });

    it('renders subtext', () => {
        render(<Hero />);
        expect(screen.getByText(/Transforming digital presence/i)).toBeInTheDocument();
    });

    it('renders footer metadata', () => {
        render(<Hero />);
        expect(screen.getByText('SCROLL TO EXPLORE')).toBeInTheDocument();
        expect(screen.getByText('(C) 2025')).toBeInTheDocument();
    });
});
