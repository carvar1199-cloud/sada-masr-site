import React from 'react';
import { sectionLabel, type Story } from '../data';
import { useNav } from '../nav';

type Props = { story: Story; size?: 'lead' | 'card' | 'wide' };

export function StoryCard({ story, size = 'card' }: Props) {
    const { go } = useNav();
    return <article className={`sm-card sm-card--${size}`}>
        <button type="button" className="sm-card__hit" onClick={() => go({ name: 'article', id: story.id })}>
            <span className={`sm-card__frame${story.image ? '' : ' sm-card__frame--text'}`}>
                {story.image
                    ? <img src={story.image} alt={story.headline} className="sm-card__img" loading="lazy" />
                    : <span className="sm-card__noimg" aria-hidden="true" />}
                <span className="sm-card__kicker">{sectionLabel(story.section)}</span>
            </span>
            <span className="sm-card__body">
                <span className="sm-card__title">{story.headline}</span>
                {size !== 'card' && story.dek && <span className="sm-card__dek">{story.dek}</span>}
                <span className="sm-card__meta">{story.timeLabel} · {story.dateLabel}</span>
            </span>
        </button>
    </article>;
}

export function MiniStory({ story }: { story: Story }) {
    const { go } = useNav();
    return <article className="sm-mini">
        <button type="button" className="sm-mini__hit" onClick={() => go({ name: 'article', id: story.id })}>
            {story.image && <img src={story.image} alt={story.headline} className="sm-mini__img" loading="lazy" />}
            <span className="sm-mini__text">
                <span className="sm-mini__kicker">{sectionLabel(story.section)}</span>
                <span className="sm-mini__title">{story.headline}</span>
                <span className="sm-mini__meta">{story.timeLabel}</span>
            </span>
        </button>
    </article>;
}

export function ListRow({ story, index }: { story: Story; index?: number }) {
    const { go } = useNav();
    return <article className="sm-row">
        <button type="button" className="sm-row__hit" onClick={() => go({ name: 'article', id: story.id })}>
            {index !== undefined && <span className="sm-row__num">{index}</span>}
            <span className="sm-row__text">
                <span className="sm-row__title">{story.headline}</span>
                <span className="sm-row__meta">{sectionLabel(story.section)} · {story.timeLabel}</span>
            </span>
        </button>
    </article>;
}

export function SectionHead({ title, blurb, onMore }: { title: string; blurb?: string; onMore?: () => void }) {
    return <div className="sm-sechead">
        <div className="sm-sechead__text">
            <h2 className="sm-sechead__title">{title}</h2>
            {blurb && <p className="sm-sechead__blurb">{blurb}</p>}
        </div>
        {onMore && <button type="button" className="sm-sechead__more" onClick={onMore}>المزيد</button>}
    </div>;
}

export function QuoteCard({ quote, attribution, story }: { quote: string; attribution: string; story: Story }) {
    const { go } = useNav();
    return <article className="sm-quote">
        <p className="sm-quote__mark">”</p>
        <p className="sm-quote__text">{quote}</p>
        <p className="sm-quote__by">{attribution}</p>
        <button type="button" className="sm-quote__link" onClick={() => go({ name: 'article', id: story.id })}>
            اقرأ الخبر كاملًا
        </button>
    </article>;
}
