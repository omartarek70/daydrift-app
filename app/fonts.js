import { Fraunces, Inter, JetBrains_Mono } from 'next/font/google';

export const displayFont = Fraunces({ subsets: ['latin'], display: 'swap', variable: '--font-display', axes: ['SOFT', 'WONK'] });
export const bodyFont = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-body' });
export const monoFont = JetBrains_Mono({ subsets: ['latin'], display: 'swap', variable: '--font-mono', weight: ['400'] });
