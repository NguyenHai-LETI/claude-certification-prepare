// 📖 Tài liệu: sắp mọi note (tất cả kỳ thi) thành một cây — mục lớn → nhóm → tài liệu — chỉ dựa vào đường dẫn và `exams`.
// Mục lớn: Tổng quan chung · mỗi kỳ thi (CCAR-F, CCDV-F, CCAO-F, CCAR-P, CCDV-P) · Bài học chung · Ghi chú chung.
// Trong mỗi kỳ thi: Thông tin kỳ thi · Ôn nhanh · Câu hỏi luyện · Ghi chú cá nhân · rồi "Bài học nguồn" theo domain
// (tên file `N-M-…` → domain DN của kỳ thi đó, tên domain lấy từ exams.yaml). Thứ tự tài liệu giữ như server trả về.
import { EXAM_CODES, type ExamCode, type ExamDef, type NoteEntry } from '../../shared/types.ts';

export interface NoteGroup {
  key: string;
  label: string;
  /** Nhóm "bài học nguồn" của một domain: giao diện cho phép thu gọn. */
  domain?: boolean;
  items: NoteEntry[];
}

export interface NoteSection {
  key: string;
  title: string;
  /** Mã kỳ thi (chỉ ở mục của một kỳ thi). */
  code?: ExamCode;
  hint?: string;
  count: number;
  groups: NoteGroup[];
}

const isExam = (s: string): s is ExamCode => (EXAM_CODES as readonly string[]).includes(s);

interface Placement {
  section: string; // 'general' | 'lessons' | 'personal' | mã kỳ thi
  group: string; // khoá nhóm; 'D<n>' cho bài học nguồn
  rank: number; // thứ tự nhóm trong mục
}

const GROUPS: Record<string, { label: string; rank: number }> = {
  overview: { label: 'Tổng quan', rank: 0 },
  exam: { label: 'Thông tin kỳ thi', rank: 1 },
  quick: { label: 'Ôn nhanh', rank: 2 },
  practice: { label: 'Câu hỏi luyện', rank: 3 },
  notes: { label: 'Ghi chú cá nhân', rank: 4 },
  lessons: { label: 'Bài học', rank: 5 },
};

function place(e: NoteEntry): Placement {
  const p = e.path;
  const file = p.slice(p.lastIndexOf('/') + 1);
  const single = e.exams?.length === 1 ? e.exams[0] : undefined;

  if (p === '00-tong-quan.md') return { section: 'general', group: 'overview', rank: 0 };
  if (p.startsWith('lessons/')) return { section: 'lessons', group: 'lessons', rank: 5 };
  if (p.startsWith('exams/')) {
    const code = file.replace(/\.[^.]+$/, '').toUpperCase();
    if (isExam(code)) return { section: code, group: 'exam', rank: 1 };
  }
  const src = p.match(/^tai-lieu-nguon\/([^/]+)\/(.+)$/);
  if (src) {
    const code = src[1].toUpperCase();
    if (isExam(code)) {
      const dom = src[2].match(/^(\d+)-\d+-/);
      if (dom) return { section: code, group: `D${dom[1]}`, rank: 10 + Number(dom[1]) };
      if (/cau-hoi|kiem-tra/.test(src[2])) return { section: code, group: 'practice', rank: 3 };
      return { section: code, group: 'quick', rank: 2 };
    }
  }
  if (p.startsWith('tai-lieu-nguon/')) return { section: 'general', group: 'overview', rank: 0 };
  if (p.startsWith('ghi-chu-ca-nhan/')) {
    if (single) {
      if (/cau-hoi|kiem-tra/.test(file)) return { section: single, group: 'practice', rank: 3 };
      if (/on-2-gio|on-nhanh|tom-tat/.test(file)) return { section: single, group: 'quick', rank: 2 };
      return { section: single, group: 'notes', rank: 4 };
    }
    return { section: 'personal', group: 'notes', rank: 4 };
  }
  return { section: single ?? 'personal', group: 'notes', rank: 4 };
}

export function buildNoteTree(entries: NoteEntry[], examOf: (code: string) => ExamDef | undefined): NoteSection[] {
  const map = new Map<string, Map<string, { rank: number; items: NoteEntry[] }>>();
  for (const e of entries) {
    const { section, group, rank } = place(e);
    const groups = map.get(section) ?? new Map();
    const g = groups.get(group) ?? { rank, items: [] };
    g.items.push(e);
    groups.set(group, g);
    map.set(section, groups);
  }

  const labelOf = (section: string, key: string): { label: string; domain: boolean } => {
    const dom = key.match(/^D(\d+)$/);
    if (dom) {
      const def = isExam(section) ? examOf(section)?.domains.find((d) => d.id === key) : undefined;
      return { label: def ? `${key} · ${def.name}` : `Domain ${dom[1]}`, domain: true };
    }
    return { label: GROUPS[key]?.label ?? key, domain: false };
  };

  const build = (key: string, title: string, hint?: string, code?: ExamCode): NoteSection | undefined => {
    const groups = map.get(key);
    if (!groups) return undefined;
    const list: NoteGroup[] = [...groups.entries()]
      .sort((a, b) => a[1].rank - b[1].rank)
      .map(([k, g]) => ({ key: k, ...labelOf(key, k), items: g.items }));
    return { key, title, code, hint, count: list.reduce((s, g) => s + g.items.length, 0), groups: list };
  };

  const out: (NoteSection | undefined)[] = [build('general', 'Tổng quan chung', 'Bốn kỳ thi, cách thi, nguồn tài liệu')];
  for (const code of EXAM_CODES) {
    const d = examOf(code);
    out.push(build(code, code, d?.short ?? d?.name, code));
  }
  out.push(build('lessons', 'Bài học chung', 'Dùng cho nhiều kỳ thi, có thuật ngữ'), build('personal', 'Ghi chú chung', 'Ghi chú cá nhân không thuộc riêng kỳ thi nào'));
  return out.filter((s): s is NoteSection => !!s);
}

/** Mục lớn chứa tài liệu `path` (để mở sẵn trong cây). */
export function sectionOf(tree: NoteSection[], path: string): string | undefined {
  return tree.find((s) => s.groups.some((g) => g.items.some((e) => e.path === path)))?.key;
}
