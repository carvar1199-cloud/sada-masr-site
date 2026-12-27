import React, { useState } from 'react';
import { bySection, sectionLabel, sections, type SectionKey } from '../data';
import { readLabel } from '../format';
import { useNav } from '../nav';
import { ListRow, StoryCard } from '../components/cards';

export function SectionPage({ sectionKey }: { sectionKey: SectionKey }) {
    const { go } = useNav();
    const [order, setOrder] = useState<'new' | 'old'>('new');
    const meta = sections.find((s) => s.key === sectionKey) ?? sections[0];
    const list = bySection(sectionKey);
    const sorted = order === 'new' ? list : [...list].reverse();
    const featured = sorted[0];
    const rest = sorted.slice(1);

    return <main className="sm-main">
        <header className="sm-sechero">
            <div className="sm-wrap">
                <p className="sm-sechero__kicker">قسم</p>
                <h1 className="sm-sechero__title">{meta.label}</h1>
                <p className="sm-sechero__blurb">{meta.blurb}</p>
                <p className="sm-sechero__count">{list.length} خبرًا منشورًا</p>
            </div>
        </header>

        <section className="sm-band sm-wrap">
            <div className="sm-secfeature">
                <StoryCard story={featured} size="wide" />
                <div className="sm-secfeature__aside">
                    <p className="sm-secfeature__head">أحدث ما نشرناه</p>
                    {rest.slice(0, 3).map((s) => <ListRow key={s.id} story={s} />)}
                </div>
            </div>
        </section>

        <section className="sm-band sm-wrap">
            <div className="sm-filters">
                <p className="sm-filters__label">ترتيب</p>
                <button type="button" className={`sm-chip${order === 'new' ? ' is-on' : ''}`}
                    onClick={() => setOrder('new')}>الأحدث أولًا</button>
                <button type="button" className={`sm-chip${order === 'old' ? ' is-on' : ''}`}
                    onClick={() => setOrder('old')}>الأقدم أولًا</button>
            </div>

            <div className="sm-list">
                {rest.map((s) => <article key={s.id} className="sm-listrow">
                    <button type="button" className="sm-listrow__hit" onClick={() => go({ name: 'article', id: s.id })}>
                        {s.image && <img src={s.image} alt={s.headline} className='sm-listrow__img' loading='lazy' />}
                        <span className="sm-listrow__text">
                            <span className="sm-listrow__title">{s.headline}</span>
                            {s.dek && <span className="sm-listrow__dek">{s.dek}</span>}
                            <span className='sm-listrow__meta'>{s.dateLabel} · {s.timeLabel} · {readLabel(s.readMins)}</span>
                        </span>
                    </button>
                </article>)}
            </div>
        </section>
    </main>;
}
