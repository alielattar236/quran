import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from '@instinct/files';
import { arNum, loadSurahText, surahByNumber } from './data';
import { STORIES, type Scene, type Story } from './qisas-data';
import { SceneArt } from './qisas-art';

function Ornament() {
    return (
        <svg className="qg-orn qg-orn-sm" viewBox="0 0 120 12" aria-hidden="true" focusable="false">
            <path d="M0 6h44" stroke="currentColor" strokeWidth="1" />
            <path d="M60 1l4 5-4 5-4-5z" fill="currentColor" />
            <path d="M52 6a8 8 0 0 1 8-5 8 8 0 0 1 8 5 8 8 0 0 1-8 5 8 8 0 0 1-8-5z" fill="none" stroke="currentColor" strokeWidth="1" />
            <path d="M76 6h44" stroke="currentColor" strokeWidth="1" />
        </svg>
    );
}

/** يقرأ آيات المشهد من نص المصحف نفسه، بنفس الرسم. */
function useAyahText(story: Story) {
    const [text, setText] = useState<Record<number, string[]>>({});
    const needed = useMemo(() => {
        const set = new Set<number>();
        for (const scene of story.scenes) if (scene.ayah) set.add(scene.ayah.s);
        return [...set];
    }, [story]);

    useEffect(() => {
        let alive = true;
        void Promise.all(needed.map((n) => loadSurahText(n))).then((lists) => {
            if (!alive) return;
            const next: Record<number, string[]> = {};
            needed.forEach((n, i) => {
                next[n] = lists[i] ?? [];
            });
            setText(next);
        });
        return () => {
            alive = false;
        };
    }, [needed]);

    return text;
}

function storyTitle(story: Story) {
    if (story.id === 'muhammad') return 'محمد صلى الله عليه وسلم';
    if (story.kind === 'sahabi') return `${story.name} رضي الله عنه`;
    if (story.id === 'isa') return `${story.name} عليهم السلام`;
    return `${story.name} عليه السلام`;
}

export function QisasIndex() {
    return (
        <div className="qg-view">
            <div className="qg-hero">
                <h1 className="qg-h1">قصص الأنبياء</h1>
                <p className="qg-hero-sub">من القرآن، ومن «قصص الأنبياء» لابن كثير</p>
                <Ornament />
            </div>

            <p className="qg-qs-lead">
                سيرة كل نبيّ ورسول من أولها إلى آخرها، ثم خاتمهم صلى الله عليه وسلم، ثم سِيَر الصحابة. كل قصة تُقرأ في مشاهد
                متتابعة، ولكل مشهد لوحة تُريك المكان واللحظة، ولا تُرسم فيها صورة نبيّ ولا صحابيّ: الحضور نور.
            </p>

            {(['nabi', 'sahabi'] as const).map((group) => {
                const items = STORIES.filter((item) => (item.kind ?? 'nabi') === group);
                if (!items.length) return null;
                return (
                    <div key={group}>
                        <h2 className="qg-h2">{group === 'nabi' ? 'الأنبياء والرسل' : 'الصحابة'}</h2>
                        <div className="qg-qs-list">
                {items.map((story) => (
                    <Link key={story.id} className="qg-qs-card" to={`/qisas/${story.id}`}>
                        <span className="qg-qs-thumb">
                            <SceneArt kind={story.art} seed={STORIES.indexOf(story)} />
                        </span>
                        <span className="qg-qs-card-main">
                            <span className="qg-qs-card-name">{story.name}</span>
                            <span className="qg-qs-card-tag">{story.tag}</span>
                        </span>
                        <span className="qg-qs-card-count">{arNum(story.scenes.length)}</span>
                    </Link>
                ))}
                        </div>
                    </div>
                );
            })}

            <p className="qg-note">
                النص من القرآن الكريم، والتفاصيل من كتاب ابن كثير بتحقيق مصطفى عبد الواحد. لا إسرائيليات، وحيث
                اختلف العلماء يُذكر الخلاف بكلمة. والرسوم رمزية: لا صورة لنبيّ ولا لرسول.
            </p>
        </div>
    );
}

function AyahBlock({ scene, text }: { scene: Scene; text?: string[] }) {
    if (!scene.ayah || !text) return null;
    const { s, from, to } = scene.ayah;
    const lines = text.slice(from - 1, to);
    if (!lines.length) return null;
    const surah = surahByNumber(s);
    return (
        <blockquote className="qg-qs-ayah">
            <p className="qg-qs-ayah-text">
                {lines.map((line, i) => (
                    <span key={i}>
                        {line}
                        <span className="qg-qs-ayah-n">{arNum(from + i)}</span>{' '}
                    </span>
                ))}
            </p>
            <cite className="qg-qs-ayah-ref">
                سورة {surah?.name ?? ''} · {arNum(from)}-{arNum(to)}
            </cite>
        </blockquote>
    );
}

export function QisasStory() {
    const { pathname } = useLocation();
    const id = pathname.split('/')[2] || STORIES[0].id;
    const index = Math.max(0, STORIES.findIndex((item) => item.id === id));
    const story = STORIES[index] ?? STORIES[0];
    const text = useAyahText(story);
    const next = STORIES[index + 1];

    return (
        <div className="qg-view qg-qs-story">
            <Link className="qg-back" to="/qisas">
                ← كل القصص
            </Link>

            <div className="qg-hero qg-qs-hero">
                <h1 className="qg-h1">{storyTitle(story)}</h1>
                <p className="qg-hero-sub">{story.tag}</p>
                <Ornament />
            </div>

            {story.scenes.map((scene, i) => (
                <section className="qg-qs-scene" key={scene.t}>
                    <figure className="qg-qs-figure">
                        {scene.img ? (
                            <span className="qg-qs-photo">
                                <img
                                    src={`qisas/${scene.img}.webp`}
                                    alt={scene.alt}
                                    width={720}
                                    height={405}
                                    loading={i === 0 ? 'eager' : 'lazy'}
                                    decoding="async"
                                    fetchPriority={i === 0 ? 'high' : 'auto'}
                                />
                            </span>
                        ) : (
                            <SceneArt kind={scene.art} seed={i + index} />
                        )}
                        <figcaption className="qg-qs-cap">
                            <span className="qg-qs-num">{arNum(i + 1)}</span>
                            {scene.alt}
                        </figcaption>
                    </figure>

                    <h2 className="qg-qs-h">{scene.t}</h2>
                    {scene.body.map((para, j) => (
                        <p className="qg-qs-p" key={j}>
                            {para}
                        </p>
                    ))}

                    <AyahBlock scene={scene} text={scene.ayah ? text[scene.ayah.s] : undefined} />

                    {scene.note ? <p className="qg-qs-note">{scene.note}</p> : null}

                    <p className="qg-qs-src">
                        {scene.ayah ? `الآية: سورة ${surahByNumber(scene.ayah.s)?.name ?? ''} ${arNum(scene.ayah.from)}` : 'من القصة'}
                        {scene.page ? ` · ابن كثير ${scene.page}` : ''}
                    </p>
                </section>
            ))}

            <div className="qg-qs-idea">
                <h2 className="qg-qs-h">الفكرة</h2>
                <p className="qg-qs-p">{story.idea.idea}</p>
                <h3 className="qg-qs-h3">مثال</h3>
                <p className="qg-qs-p">{story.idea.example}</p>
                <h3 className="qg-qs-h3">ببساطة</h3>
                <p className="qg-qs-p qg-qs-simple">{story.idea.simple}</p>
            </div>

            <p className="qg-qs-src qg-qs-src-block">
                المصدر: القرآن الكريم · ابن كثير، قصص الأنبياء، تحقيق مصطفى عبد الواحد، دار التأليف ١٩٦٨، {story.pages}
            </p>

            <div className="qg-qs-nav">
                <Link className="qg-qs-navlink" to="/qisas">
                    كل القصص
                </Link>
                {next ? (
                    <Link className="qg-qs-navlink qg-qs-navnext" to={`/qisas/${next.id}`}>
                        {next.name} ←
                    </Link>
                ) : null}
            </div>
        </div>
    );
}
