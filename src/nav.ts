import React, { createContext, useContext } from 'react';
import type { SectionKey } from './data';

export type View =
    | { name: 'home' }
    | { name: 'article'; id: string }
    | { name: 'section'; key: SectionKey };

type Nav = { view: View; go: (view: View) => void };

export const NavContext = createContext<Nav>({ view: { name: 'home' }, go: () => {} });

export const useNav = () => useContext(NavContext);

export function toHash(view: View): string {
    if (view.name === 'article') return `#/story/${view.id}`;
    if (view.name === 'section') return `#/section/${view.key}`;
    return '#/';
}

export function fromHash(hash: string): View {
    const path = hash.replace(/^#\/?/, '');
    const [head, arg] = path.split('/');
    if (head === 'story' && arg) return { name: 'article', id: arg };
    if (head === 'section' && arg) return { name: 'section', key: arg as SectionKey };
    return { name: 'home' };
}
