import React, { useCallback, useMemo, useState } from 'react';
import { NavContext, type View } from './nav';
import { SiteFooter, SiteHeader, Ticker } from './components/chrome';
import { Home } from './pages/Home';
import { Article } from './pages/Article';
import { SectionPage } from './pages/SectionPage';
import { stories } from './data';

/**
 * The site is a single-page app: navigation is kept in React state.
 * The hosted viewer owns the URL (its preview credential lives in the hash),
 * so the site never writes to history.
 */
export function App() {
    const [view, setView] = useState<View>({ name: 'home' });

    const go = useCallback((next: View) => {
        setView(next);
        try {
            window.scrollTo({ top: 0, behavior: 'auto' });
        } catch {
            /* the viewer frame may not expose page scroll */
        }
    }, []);

    const nav = useMemo(() => ({ view, go }), [view, go]);

    return <NavContext.Provider value={nav}>
        <div className="sm-site" dir="rtl" lang="ar">
            <SiteHeader />
            <Ticker items={stories} />
            {view.name === 'home' && <Home />}
            {view.name === 'article' && <Article id={view.id} />}
            {view.name === 'section' && <SectionPage sectionKey={view.key} />}
            <SiteFooter />
        </div>
    </NavContext.Provider>;
}
