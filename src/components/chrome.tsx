import React, { useState } from 'react';
import { sections, stories, type Story } from '../data';
import { useNav } from '../nav';
import logo from '../media/logo.jpg';

const TELEGRAM = 'https://t.me/sadamisr1';
const FACEBOOK = 'https://www.facebook.com/sadamisr02';
const KARAMA = 'https://karamamap.com';

export function SiteHeader() {
    const { view, go } = useNav();
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState('');

    const results = query.trim().length > 1
        ? stories.filter((s) => (s.headline + ' ' + s.dek).includes(query.trim())).slice(0, 6)
        : [];

    const isActive = (key?: string) =>
        key ? view.name === 'section' && view.key === key : view.name === 'home';

    return <header className="sm-head">
        <div className="sm-head__bar">
            <div className="sm-wrap sm-head__barin">
                <p className="sm-head__date">الأحد 27 ديسمبر 2026 · القاهرة</p>
                <div className="sm-head__barLinks">
                    <a href={TELEGRAM} target="_blank" rel="noreferrer">تليجرام</a>
                    <a href={FACEBOOK} target="_blank" rel="noreferrer">فيسبوك</a>
                    <span className="sm-live"><i />متابعة مباشرة</span>
                </div>
            </div>
        </div>

        <div className="sm-wrap sm-head__main">
            <button type="button" className="sm-brand" onClick={() => go({ name: 'home' })}>
                <img src={logo} alt="شعار صدى مصر" className="sm-brand__mark" />
                <span className="sm-brand__text">
                    <span className="sm-brand__name">صدى مصر</span>
                    <span className="sm-brand__tag">من قلب الشارع المصري</span>
                </span>
            </button>

            <div className="sm-head__tools">
                <div className={`sm-search${open ? ' is-open' : ''}`}>
                    <input
                        className="sm-search__input"
                        type="search"
                        value={query}
                        placeholder="ابحث في صدى مصر"
                        aria-label="ابحث في صدى مصر"
                        onChange={(e) => setQuery(e.target.value)}
                        onFocus={() => setOpen(true)}
                    />
                    <button type="button" className="sm-search__btn" onClick={() => setOpen(!open)} aria-expanded={open}>
                        بحث
                    </button>
                    {open && query.trim().length > 1 && <div className="sm-search__panel">
                        {results.length === 0 && <p className="sm-search__empty">لا نتائج مطابقة.</p>}
                        {results.map((s) => <button type="button" key={s.id} className="sm-search__hit"
                            onClick={() => { go({ name: 'article', id: s.id }); setOpen(false); setQuery(''); }}>
                            <span className="sm-search__hitSec">{sections.find((x) => x.key === s.section)?.label}</span>
                            <span className="sm-search__hitTitle">{s.headline}</span>
                        </button>)}
                    </div>}
                </div>
                <a className="sm-cta" href={KARAMA} target="_blank" rel="noreferrer">خريطة الكرامة</a>
            </div>
        </div>

        <nav className="sm-nav" aria-label="أقسام الموقع">
            <div className="sm-wrap sm-nav__in">
                <button type="button" className={`sm-nav__link${isActive() ? ' is-active' : ''}`}
                    onClick={() => go({ name: 'home' })}>الرئيسية</button>
                {sections.map((s) => <button type="button" key={s.key}
                    className={`sm-nav__link${isActive(s.key) ? ' is-active' : ''}`}
                    onClick={() => go({ name: 'section', key: s.key })}>{s.label}</button>)}
            </div>
        </nav>
    </header>;
}

export function Ticker({ items }: { items: Story[] }) {
    const { go } = useNav();
    const line = items.slice(0, 5);
    return <div className="sm-ticker">
        <div className="sm-wrap sm-ticker__in">
            <span className="sm-ticker__label">عاجل</span>
            <div className="sm-ticker__viewport">
                <div className="sm-ticker__track">
                    {line.map((s) => <button type="button" key={s.id} className="sm-ticker__item"
                        onClick={() => go({ name: 'article', id: s.id })}>
                        <span className="sm-ticker__time">{s.timeLabel}</span>{s.headline}
                    </button>)}
                </div>
            </div>
        </div>
    </div>;
}

export function SiteFooter() {
    const { go } = useNav();
    return <footer className="sm-foot">
        <div className="sm-wrap sm-foot__in">
            <div className="sm-foot__brand">
                <img src={logo} alt="شعار صدى مصر" className="sm-foot__mark" />
                <p className="sm-foot__name">صدى مصر</p>
                <p className="sm-foot__tag">من قلب الشارع المصري</p>
                <p className="sm-foot__note">صحيفة يومية تغطي ما لا يُقال في الإعلام الرسمي.</p>
            </div>
            <div className="sm-foot__col">
                <p className="sm-foot__head">الأقسام</p>
                {sections.map((s) => <button type="button" key={s.key} className="sm-foot__link"
                    onClick={() => go({ name: 'section', key: s.key })}>{s.label}</button>)}
            </div>
            <div className="sm-foot__col">
                <p className="sm-foot__head">تابعنا</p>
                <a className="sm-foot__link" href={TELEGRAM} target="_blank" rel="noreferrer">قناة تليجرام</a>
                <a className="sm-foot__link" href={FACEBOOK} target="_blank" rel="noreferrer">صفحة فيسبوك</a>
                <a className="sm-foot__link" href={KARAMA} target="_blank" rel="noreferrer">خريطة الكرامة</a>
            </div>
            <div className="sm-foot__col">
                <p className="sm-foot__head">هاشتاجاتنا</p>
                <p className="sm-foot__tags">#هانت · #احنا_الشعب · #علشان_بكرة</p>
            </div>
        </div>
        <div className="sm-wrap sm-foot__bottom">
            <span>© 2026 صدى مصر. كل الحقوق محفوظة.</span>
            <span>نموذج تصميم أولي — المحتوى من منشورات صدى مصر المنشورة.</span>
        </div>
    </footer>;
}
