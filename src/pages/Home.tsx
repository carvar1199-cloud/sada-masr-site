import React from 'react';
import { byId, bySection, sections, stories } from '../data';
import { readLabel } from '../format';
import { useNav } from '../nav';
import { ListRow, MiniStory, QuoteCard, SectionHead, StoryCard } from '../components/cards';

const pick = (ids: string[]) => ids.map((id) => byId(id));

export function Home() {
    const { go } = useNav();
    const latest = stories.slice(0, 5);
    const lead = byId('5540');
    const side = pick(['5538', '5527']);
    const grid = pick(['5552', '5539', '5435']);
    const politics = bySection('politics').filter((s) => s.id !== '5539');
    const rights = bySection('rights').filter((s) => s.id !== '5540');
    const economy = bySection('economy').filter((s) => s.id !== '5527');
    const reports = bySection('reports');
    const longRead = byId('5442');
    const quoteStory = byId('5438');

    return <main className="sm-main">
        <section className="sm-hero sm-wrap">
            <div className="sm-hero__lead">
                <StoryCard story={lead} size="lead" />
            </div>
            <aside className="sm-hero__side">
                {side.map((s) => <MiniStory key={s.id} story={s} />)}
                <div className="sm-latest">
                    <p className="sm-latest__head">أحدث الأخبار</p>
                    <ol className="sm-latest__list">
                        {['5470', '5490', '5471', '5436'].map((id, i) => <li key={id}>
                            <button type="button" className="sm-latest__item" onClick={() => go({ name: 'article', id })}>
                                <span className="sm-latest__num">{i + 1}</span>
                                <span className="sm-latest__title">{byId(id).headline}</span>
                            </button>
                        </li>)}
                    </ol>
                </div>
                <a className="sm-follow" href="https://t.me/sadamisr1" target="_blank" rel="noreferrer">
                    <span className="sm-follow__title">تابع صدى مصر على تليجرام</span>
                    <span className="sm-follow__sub">الأخبار تصل أولًا بأول · @sadamisr1</span>
                </a>
            </aside>
        </section>

        <section className="sm-band sm-wrap">
            <SectionHead title="آخر الأخبار" blurb="ما نشرته صدى مصر اليوم." />
            <div className="sm-grid3">
                {grid.map((s) => <StoryCard key={s.id} story={s} />)}
            </div>
        </section>

        <section className="sm-band sm-band--sand">
            <div className="sm-wrap">
                <SectionHead title="سياسة" blurb={sections.find((s) => s.key === 'politics')?.blurb}
                    onMore={() => go({ name: 'section', key: 'politics' })} />
                <div className="sm-split">
                    <StoryCard story={politics[0]} size="wide" />
                    <div className="sm-split__rows">
                        {politics.slice(1, 5).map((s) => <ListRow key={s.id} story={s} />)}
                    </div>
                </div>
            </div>
        </section>

        <section className="sm-band sm-wrap">
            <SectionHead title="حقوق الإنسان" blurb={sections.find((s) => s.key === 'rights')?.blurb}
                onMore={() => go({ name: 'section', key: 'rights' })} />
            <div className="sm-rights">
                {rights.slice(0, 2).map((s) => <StoryCard key={s.id} story={s} />)}
                <QuoteCard story={quoteStory} attribution="صدى مصر"
                    quote="فلا تنخدع بطول بقاء الظلم، ولا تخلط بين صمت اللحظة ونهاية الحكاية.. فلكل طغيان نهاية، ولكل استبداد أجل." />
            </div>
            <div className="sm-rows2">
                {rights.slice(2, 4).map((s) => <ListRow key={s.id} story={s} />)}
            </div>
        </section>

        <section className="sm-band sm-band--sand">
            <div className="sm-wrap">
                <SectionHead title="اقتصاد" blurb={sections.find((s) => s.key === 'economy')?.blurb}
                    onMore={() => go({ name: 'section', key: 'economy' })} />
                <div className="sm-grid3">
                    {economy.slice(0, 3).map((s) => <StoryCard key={s.id} story={s} />)}
                </div>
                <div className="sm-rows2 sm-rows2--top">
                    {economy.slice(3, 5).map((s) => <ListRow key={s.id} story={s} />)}
                </div>
            </div>
        </section>

        <section className="sm-band sm-wrap">
            <SectionHead title="تقارير" blurb={sections.find((s) => s.key === 'reports')?.blurb}
                onMore={() => go({ name: 'section', key: 'reports' })} />
            <div className="sm-reports">
                <article className="sm-longread">
                    <p className="sm-longread__kicker">تقرير مطوّل</p>
                    <h3 className="sm-longread__title">{longRead.headline}</h3>
                    <p className="sm-longread__dek">{longRead.dek}</p>
                    <p className="sm-longread__meta">{longRead.dateLabel} · {readLabel(longRead.readMins)}</p>
                    <button type="button" className="sm-longread__cta"
                        onClick={() => go({ name: 'article', id: longRead.id })}>اقرأ التقرير</button>
                </article>
                {reports.filter((s) => s.id !== longRead.id).slice(0, 2).map((s) => <StoryCard key={s.id} story={s} />)}
            </div>
        </section>

        <section className="sm-karama">
            <div className="sm-wrap sm-karama__in">
                <div>
                    <p className="sm-karama__kicker">حملة مفتوحة</p>
                    <h2 className="sm-karama__title">خريطة الكرامة</h2>
                    <p className="sm-karama__text">سجّل موقفك من دون اسم ولا رقم. البيانات في مكان واحد، والقرار عند الشعب.</p>
                </div>
                <a className="sm-karama__btn" href="https://karamamap.com" target="_blank" rel="noreferrer">
                    ادخل الخريطة
                </a>
            </div>
        </section>

        <section className="sm-band sm-wrap">
            <SectionHead title="مختارات المحررين" blurb="قصص من أرشيف الأيام الماضية." />
            <div className="sm-rows2">
                {['5538', '5518', '5473', '5550'].map((id) => <ListRow key={id} story={byId(id)} />)}
            </div>
        </section>
    </main>;
}
