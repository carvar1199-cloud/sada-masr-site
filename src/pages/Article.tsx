import React from 'react';
import { byId, bySection, sectionLabel, stories } from '../data';
import { readLabel } from '../format';
import { useNav } from '../nav';
import { StoryCard } from '../components/cards';

export function Article({ id }: { id: string }) {
    const { go } = useNav();
    const story = byId(id);
    const related = bySection(story.section).filter((s) => s.id !== story.id).slice(0, 3);
    const fallback = stories.filter((s) => s.id !== story.id).slice(0, 3);
    const more = related.length >= 2 ? related : fallback;
    const pull = story.body.length > 2 ? story.body[1] : '';

    return <main className="sm-main">
        <article className="sm-article sm-wrap">
            <nav className="sm-crumb" aria-label="مسار التصفح">
                <button type="button" onClick={() => go({ name: 'home' })}>الرئيسية</button>
                <span>/</span>
                <button type="button" onClick={() => go({ name: 'section', key: story.section })}>{sectionLabel(story.section)}</button>
            </nav>

            <header className="sm-article__head">
                <p className="sm-article__kicker">{sectionLabel(story.section)}</p>
                <h1 className="sm-article__title">{story.headline}</h1>
                {story.dek && <p className="sm-article__dek">{story.dek}</p>}
                <div className="sm-article__meta">
                    <span className="sm-article__by">صدى مصر</span>
                    <span>{story.dateLabel}</span>
                    <span>{story.timeLabel}</span>
                    <span>{readLabel(story.readMins)}</span>
                </div>
            </header>

            {story.image && <figure className="sm-article__figure">
                <img src={story.image} alt={story.headline} className="sm-article__img" />
                <figcaption>الصورة من منشور الخبر على قناة صدى مصر.</figcaption>
            </figure>}

            <div className="sm-article__body">
                {story.body.length === 0 && <p className="sm-article__lead">التفاصيل كما نشرتها صدى مصر على قناتها.</p>}
                {story.body.map((p, i) => (
                    pull && i === 1
                        ? <blockquote key={i} className="sm-article__quote">{p}</blockquote>
                        : <p key={i} className={i === 0 ? 'sm-article__lead' : undefined}>{p}</p>
                ))}
            </div>

            <div className="sm-article__tags">
                <span className="sm-article__tagsHead">هاشتاجات</span>
                {story.tags.map((t) => <span key={t} className="sm-tag">#{t}</span>)}
            </div>

            <div className="sm-article__follow">
                <p>تابع صدى مصر على تليجرام لتصل الأخبار أولًا.</p>
                <a className="sm-article__followBtn" href="https://t.me/sadamisr1" target="_blank" rel="noreferrer">قناة تليجرام</a>
            </div>
        </article>

        <section className="sm-band sm-band--sand">
            <div className="sm-wrap">
                <div className="sm-sechead">
                    <div className="sm-sechead__text">
                        <h2 className="sm-sechead__title">اقرأ أيضًا</h2>
                        <p className="sm-sechead__blurb">من قسم {sectionLabel(story.section)}.</p>
                    </div>
                </div>
                <div className="sm-grid3">
                    {more.map((s) => <StoryCard key={s.id} story={s} />)}
                </div>
            </div>
        </section>
    </main>;
}
