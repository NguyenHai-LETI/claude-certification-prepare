// 📖 Tài liệu (/notes/<path>#anchor): TẤT CẢ tài liệu của mọi kỳ thi trong một cây (không lọc theo kỳ thi đang chọn ở thanh trên):
// mục lớn (tổng quan · từng kỳ thi · bài học chung · ghi chú chung) → nhóm → tài liệu, xem lib/noteTree.ts.
// Ô tìm kiếm (note + câu hỏi) ở đầu cột trái, nội dung (Markdown → marked → DOMPurify, hoặc HTML bài học → DOMPurify)
// trong <article class="lesson">, mục lục từ `headings`, neo `#hash` cuộn tới sau khi render.
import { useEffect, useMemo, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { enc, qs } from '../lib/api.ts';
import { navigate, noteHref, useRoute, Link } from '../lib/router.ts';
import { useFetch, useStore } from '../lib/store.tsx';
import { findAnchor, renderMarkdown, sanitizeLesson } from '../lib/markdown.tsx';
import { buildNoteTree, sectionOf, type NoteGroup, type NoteSection } from '../lib/noteTree.ts';
import { Empty, ErrorBox, Loading } from '../components/ui.tsx';
import { QuestionModal } from '../components/QuestionDetail.tsx';
import type { NoteEntry, NoteFile, SearchHit } from '../../shared/types.ts';

export function Notes() {
  const route = useRoute();
  const { examOf } = useStore();
  const path = route.parts.slice(1).join('/');
  const { data: entries, error: listError } = useFetch<NoteEntry[]>('/api/notes', ['notes']);
  const [treeOpen, setTreeOpen] = useState(false);

  useEffect(() => setTreeOpen(false), [path]);

  const tree = useMemo(() => buildNoteTree(entries ?? [], examOf), [entries, examOf]);
  const activeSection = useMemo(() => sectionOf(tree, path), [tree, path]);
  const total = entries?.length ?? 0;

  return (
    <div className="notes-layout">
      <aside className="notes-side">
        <SearchBox />
        <button type="button" className="btn sm tree-toggle" aria-expanded={treeOpen} onClick={() => setTreeOpen((o) => !o)}>
          📚 Danh sách tài liệu {treeOpen ? '▴' : '▾'}
        </button>
        <nav className={`notes-tree card ${treeOpen ? 'open' : ''}`} aria-label="Tài liệu">
          <ErrorBox error={listError} />
          {!entries && !listError && <Loading />}
          {path && (
            <Link to="/notes" className="tree-link tree-all">
              ← Tất cả tài liệu {total ? `(${total})` : ''}
            </Link>
          )}
          {tree.map((s) => (
            <Fold key={s.key} className="tree-section" forceOpen={s.key === activeSection} summary={<SectionTitle s={s} />}>
              {s.groups.map((g) => (
                <GroupList key={g.key} g={g} path={path} />
              ))}
            </Fold>
          ))}
        </nav>
      </aside>
      <div className="notes-main">{path ? <NoteView path={path} /> : <NotesIndex tree={tree} total={total} />}</div>
    </div>
  );
}

/** <details> có trạng thái mở/đóng riêng; tự mở khi `forceOpen` chuyển sang true (tài liệu đang xem nằm trong đó). */
function Fold({ summary, children, className, forceOpen }: { summary: ReactNode; children: ReactNode; className: string; forceOpen?: boolean }) {
  const [open, setOpen] = useState(!!forceOpen);
  useEffect(() => {
    if (forceOpen) setOpen(true);
  }, [forceOpen]);
  return (
    <details className={className} open={open} onToggle={(e) => setOpen(e.currentTarget.open)}>
      <summary>{summary}</summary>
      {children}
    </details>
  );
}

function SectionTitle({ s }: { s: NoteSection }) {
  return (
    <span className="tree-title">
      <span className="strong">{s.title}</span>
      <span className="tree-count">{s.count}</span>
    </span>
  );
}

function GroupList({ g, path }: { g: NoteGroup; path: string }) {
  const links = g.items.map((e) => (
    <Link key={e.path} to={noteHref(e.path)} className={`tree-link ${e.path === path ? 'active' : ''}`} aria-current={e.path === path ? 'page' : undefined}>
      {e.title}
    </Link>
  ));
  if (g.domain)
    return (
      <Fold className="tree-domain" forceOpen={g.items.some((e) => e.path === path)} summary={<span className="tree-glabel">{g.label} <span className="tree-count">{g.items.length}</span></span>}>
        {links}
      </Fold>
    );
  return (
    <div className="tree-group">
      <div className="tree-head">{g.label}</div>
      {links}
    </div>
  );
}

function NotesIndex({ tree, total }: { tree: NoteSection[]; total: number }) {
  return (
    <div className="stack">
      <div className="page-head">
        <div>
          <h1>📖 Tài liệu</h1>
          <p>
            Toàn bộ {total} tài liệu của cả 5 kỳ thi, gom theo kỳ thi và loại tài liệu. Chọn ở danh sách bên trái, ở đây, hoặc tìm kiếm.
          </p>
        </div>
      </div>
      {tree.length > 1 && (
        <div className="note-jump row" aria-label="Chuyển nhanh tới mục">
          {tree.map((s) => (
            <a key={s.key} href={`#sec-${s.key}`} className="chip" onClick={(e) => jump(e, s.key)}>
              {s.title} <span className="tree-count">{s.count}</span>
            </a>
          ))}
        </div>
      )}
      {tree.map((s) => (
        <section key={s.key} id={`sec-${s.key}`} className="card note-section">
          <h2>
            {s.title} {s.hint && <span className="tiny muted note-hint">{s.hint}</span>}
          </h2>
          {s.groups.map((g) => (
            <div key={g.key} className="note-group">
              <div className="tree-head">
                {g.label} <span className="tree-count">{g.items.length}</span>
              </div>
              <div className="note-list">
                {g.items.map((e) => (
                  <Link key={e.path} to={noteHref(e.path)} className="note-item">
                    {e.title}
                    {s.code === undefined && e.exams && e.exams.length > 0 && (
                      <span className="row" style={{ gap: 4 }}>
                        {e.exams.map((x) => (
                          <span key={x} className="badge">
                            {x}
                          </span>
                        ))}
                      </span>
                    )}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </section>
      ))}
    </div>
  );
}

function jump(e: MouseEvent, key: string) {
  e.preventDefault();
  document.getElementById(`sec-${key}`)?.scrollIntoView({ block: 'start', behavior: 'smooth' });
}

function NoteView({ path }: { path: string }) {
  const route = useRoute();
  const { data: file, error, reload } = useFetch<NoteFile>(`/api/notes/file?path=${enc(path)}`, ['notes']);
  const ref = useRef<HTMLElement>(null);
  const html = useMemo(() => {
    if (!file) return '';
    return file.format === 'md' ? renderMarkdown(file.content, { base: file.path, headings: file.headings, addIds: true }) : sanitizeLesson(file.content, file.path);
  }, [file]);

  // scroll to the hash anchor once the content is in the DOM (and on every hash navigation)
  useEffect(() => {
    if (!html || !ref.current) return;
    if (!route.hash) {
      window.scrollTo({ top: 0 });
      return;
    }
    const el = findAnchor(ref.current, route.hash);
    if (el) {
      // open collapsed <details> that contain the target
      for (let p: HTMLElement | null = el; p; p = p.parentElement) if (p.tagName === 'DETAILS') (p as HTMLDetailsElement).open = true;
      requestAnimationFrame(() => el.scrollIntoView({ block: 'start' }));
      el.classList.add('anchor-hit');
      const t = setTimeout(() => el.classList.remove('anchor-hit'), 1600);
      return () => clearTimeout(t);
    }
  }, [html, route.hash, route.key]);

  useEffect(() => {
    if (file) document.title = `${file.title} · Claude Cert`;
    return () => {
      document.title = 'Claude Cert Trainer';
    };
  }, [file]);

  const onClick = (e: MouseEvent<HTMLElement>) => {
    const a = (e.target as Element).closest('a');
    const href = a?.getAttribute('href');
    if (!href || !href.startsWith('#') || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    navigate(`${noteHref(path)}${href}`);
  };

  if (!file) return error ? <ErrorBox error={error} onRetry={reload} /> : <Loading text="Đang mở tài liệu…" />;
  // lesson fragments carry their own "Mục lục" (<details class="toc">): no second one
  const ownToc = file.format === 'html' && /class="[^"]*\btoc\b/.test(file.content);
  const toc = ownToc ? [] : file.headings.filter((h) => h.level >= 2 && h.level <= 3);
  return (
    <div className="stack">
      <div className="row between note-head">
        <div className="tiny muted mono">{file.path}</div>
        <div className="row" style={{ gap: 4 }}>
          {file.exams?.map((x) => (
            <span key={x} className="badge">
              {x}
            </span>
          ))}
        </div>
      </div>
      {toc.length > 2 && (
        <details className="card note-toc">
          <summary>Mục lục ({toc.length})</summary>
          <ol>
            {toc.map((h) => (
              <li key={h.id} className={h.level === 3 ? 'sub' : ''}>
                <Link to={`${noteHref(path)}#${encodeURIComponent(h.id)}`}>{h.text}</Link>
              </li>
            ))}
          </ol>
        </details>
      )}
      <div className="card note-card-body">
        <article
          ref={ref}
          className={`lesson ${file.format === 'md' ? 'md lesson-md' : 'lesson-html'}`}
          onClick={onClick}
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>
    </div>
  );
}

function SearchBox() {
  const [q, setQ] = useState('');
  const [term, setTerm] = useState('');
  const [qid, setQid] = useState<string>();
  useEffect(() => {
    const t = setTimeout(() => setTerm(q.trim()), 250);
    return () => clearTimeout(t);
  }, [q]);
  const { data: hits, loading, error } = useFetch<SearchHit[]>(term.length >= 2 ? `/api/search${qs({ q: term })}` : null);
  return (
    <div className="note-search">
      <label className="sr-only" htmlFor="note-search">
        Tìm trong tài liệu và câu hỏi
      </label>
      <input id="note-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="🔍 Tìm tài liệu, câu hỏi…" />
      {term.length >= 2 && (
        <div className="search-hits card" role="region" aria-label="Kết quả tìm kiếm" aria-live="polite">
          {loading && !hits && <Loading text="Đang tìm…" />}
          {error && <div className="small bad">{error}</div>}
          {hits && !hits.length && <Empty icon="🔍">Không thấy «{term}».</Empty>}
          {hits?.map((h, i) =>
            h.kind === 'note' && h.path ? (
              <Link key={i} to={noteHref(h.path)} className="hit" onClick={() => setQ('')}>
                <span className="small strong">📖 {h.title}</span>
                <Snippet text={h.snippet} />
              </Link>
            ) : (
              <button key={i} type="button" className="hit" onClick={() => h.qid && setQid(h.qid)}>
                <span className="small strong">❓ {h.title}</span>
                <Snippet text={h.snippet} />
              </button>
            ),
          )}
          <div className="row" style={{ justifyContent: 'flex-end' }}>
            <button type="button" className="btn ghost sm" onClick={() => setQ('')}>
              Đóng
            </button>
          </div>
        </div>
      )}
      {qid && <QuestionModal qid={qid} onClose={() => setQid(undefined)} />}
    </div>
  );
}

/** Plain-text snippet with the match inside «…» → <mark>. */
function Snippet({ text }: { text: string }) {
  const parts = text.split(/«|»/);
  return (
    <span className="tiny dim snippet">
      {parts.map((p, i) => (i % 2 ? <mark key={i}>{p}</mark> : <span key={i}>{p}</span>))}
    </span>
  );
}
