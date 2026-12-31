import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen, CalendarDays, Library, MessageCircle, Lightbulb, Shuffle,
  Menu, X, Star, LockKeyhole, Plus, Heart, Sparkles, Download, Trash2,
  Upload, ScrollText, Trophy, ChevronLeft, ChevronRight,
} from 'lucide-react';
import { supabase, isConnected } from './supabaseClient.js';
import { seedData } from './seedData.js';

const NAV = [
  { id: 'home', label: 'Inicio', icon: BookOpen },
  { id: 'draw', label: 'Propuestas y sorteo', icon: Shuffle },
  { id: 'library', label: 'Biblioteca', icon: Library },
  { id: 'reviews', label: 'Reseñas', icon: MessageCircle },
  { id: 'ideas', label: 'Recomendaciones', icon: Lightbulb },
  { id: 'rules', label: 'Normas', icon: ScrollText },
];

const MONTH_NAMES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio',
  'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

function monthLabel(month) {
  if (!month) return '';
  const [y, m] = month.split('-').map(Number);
  return `${MONTH_NAMES[m - 1]} de ${y}`;
}

function fmtDate(iso) {
  if (!iso) return '';
  return new Date(`${iso}T12:00:00`).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
}

function fmtNum(n, digits = 2) {
  return n == null ? '—' : Number(n).toFixed(digits).replace('.', ',');
}

function fmtSize(bytes) {
  if (!bytes) return '';
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1).replace('.', ',')} MB`;
}

// Estadísticas de una lectura a partir de sus reseñas. Las notas fuera de
// la escala 1-5 se conservan en su reseña pero no entran en la media.
function bookStats(reviews) {
  const valid = reviews.filter((r) => Number(r.rating) >= 1 && Number(r.rating) <= 5);
  const days = reviews
    .filter((r) => r.start_date && r.end_date && r.end_date >= r.start_date)
    .map((r) => (new Date(r.end_date) - new Date(r.start_date)) / 86400000 + 1);
  const byEnd = [...reviews].filter((r) => r.end_date).sort((a, b) => a.end_date.localeCompare(b.end_date));
  return {
    count: reviews.length,
    average: valid.length ? valid.reduce((s, r) => s + Number(r.rating), 0) / valid.length : null,
    avgDays: days.length ? days.reduce((s, d) => s + d, 0) / days.length : null,
    min: valid.length ? Math.min(...valid.map((r) => Number(r.rating))) : null,
    max: valid.length ? Math.max(...valid.map((r) => Number(r.rating))) : null,
    first: byEnd[0] || null,
    last: byEnd[byEnd.length - 1] || null,
  };
}

function Stars({ rating }) {
  const value = Number(rating);
  return (
    <span className="stars" aria-label={`${fmtNum(value)} de 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} size={14} fill={value >= n - 0.25 ? 'currentColor' : 'none'} />
      ))}
      <b>{fmtNum(value)}/5</b>
    </span>
  );
}

function Cover({ book, onClick, className = '' }) {
  if (book?.cover_url) {
    return (
      <button type="button" className={`cover ${className}`} onClick={onClick} aria-label={`Ver ${book.title}`}>
        <img src={book.cover_url} alt={`Portada de ${book.title}`} loading="lazy" />
      </button>
    );
  }
  return (
    <button type="button" className={`cover cover-generic ${className}`} onClick={onClick} aria-label={`Ver ${book?.title || 'libro'}`}>
      <BookOpen size={34} />
      <span>{book?.title}</span>
      <small>{book?.author}</small>
    </button>
  );
}

// Busca la portada en Open Library por título y autor/a.
async function findCover(title, author) {
  try {
    const q = encodeURIComponent(`${title} ${author}`);
    const res = await fetch(`https://openlibrary.org/search.json?q=${q}&limit=5&fields=title,author_name,cover_i,language`);
    const data = await res.json();
    const docs = (data.docs || []).filter((d) => d.cover_i);
    const spanish = docs.find((d) => (d.language || []).includes('spa'));
    const doc = spanish || docs[0];
    return doc ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-L.jpg` : null;
  } catch {
    return null;
  }
}

export default function App() {
  const [section, setSection] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);
  const [books, setBooks] = useState(seedData.books);
  const [events, setEvents] = useState(seedData.events);
  const [proposals, setProposals] = useState([]);
  const [history, setHistory] = useState(seedData.drawHistory);
  const [reviews, setReviews] = useState(seedData.reviews);
  const [ideas, setIdeas] = useState([]);
  const [files, setFiles] = useState(seedData.files);
  const [detail, setDetail] = useState(null);
  const [passwordPrompt, setPasswordPrompt] = useState(null);

  const currentMonth = new Date().toISOString().slice(0, 7);
  const [agendaMonth, setAgendaMonth] = useState(currentMonth);
  const [proposalMonth, setProposalMonth] = useState(currentMonth);

  async function load() {
    if (!supabase) return;
    const [b, e, p, h, r, i, f] = await Promise.all([
      supabase.from('books').select('*').order('month', { ascending: true }),
      supabase.from('events').select('*').order('event_date'),
      supabase.from('proposals').select('*').order('created_at', { ascending: false }),
      supabase.from('draw_history').select('*').order('month', { ascending: true }),
      supabase.from('reviews').select('*').order('created_at', { ascending: false }),
      supabase.from('recommendations').select('*').order('created_at', { ascending: false }),
      supabase.from('book_files').select('*').order('created_at', { ascending: true }),
    ]);
    if (!b.error && b.data.length) setBooks(b.data);
    if (!e.error) setEvents(e.data);
    if (!p.error) setProposals(p.data);
    if (!h.error && h.data.length) setHistory(h.data);
    if (!r.error && r.data.length) setReviews(r.data);
    if (!i.error) setIdeas(i.data);
    if (!f.error) setFiles(f.data);
  }

  useEffect(() => { load(); }, []);

  const selected = books.find((b) => b.status === 'selected') || books[books.length - 1];
  const readBooks = books.filter((b) => b.status === 'read');
  const fanCovers = useMemo(() => {
    const pool = readBooks.length ? readBooks : books;
    return [...pool].sort(() => Math.random() - 0.5).slice(0, 3);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [books.length]);

  function go(id) {
    setSection(id);
    setMobileOpen(false);
    window.scrollTo({ top: 0 });
  }

  function requireConnection() {
    if (isConnected) return true;
    setNotice('La web está en modo lectura: conecta Supabase para guardar cambios (ver README).');
    return false;
  }

  // Contraseña recordada solo durante la sesión del navegador.
  function askPassword({ title, label, sessionKey, onSubmit }) {
    const saved = sessionKey ? sessionStorage.getItem(sessionKey) : null;
    if (saved) { onSubmit(saved); return; }
    setPasswordPrompt({ title, label, sessionKey, onSubmit });
  }

  async function adminDelete(kind, id, label) {
    if (!requireConnection()) return;
    askPassword({
      title: `Borrar ${label}`,
      label: 'Contraseña de administradora',
      sessionKey: null,
      onSubmit: async (password) => {
        setBusy(true);
        const { error } = await supabase.rpc('admin_delete', { p_kind: kind, p_id: id, p_password: password });
        setBusy(false);
        setNotice(error ? error.message : 'Borrado.');
        if (!error) load();
      },
    });
  }

  const shared = {
    books, events, proposals, history, reviews, ideas, files, selected, readBooks,
    fanCovers, agendaMonth, setAgendaMonth, proposalMonth, setProposalMonth,
    currentMonth, go, setDetail, setNotice, busy, setBusy, load, requireConnection,
    askPassword, adminDelete,
  };

  return (
    <div className="app">
      <header className="top">
        <div className="brand" onClick={() => go('home')}>
          <span className="brand-name">LECTUCLUB</span>
          <span className="brand-tag">No un club de lectura cualquiera</span>
        </div>
        <button className="mobile-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Abrir menú">
          {mobileOpen ? <X /> : <Menu />}
        </button>
        <nav className={mobileOpen ? 'nav open' : 'nav'}>
          {NAV.map((n) => (
            <button key={n.id} className={section === n.id ? 'nav-link active' : 'nav-link'} onClick={() => go(n.id)}>
              <n.icon size={16} />{n.label}
            </button>
          ))}
        </nav>
      </header>

      <main>
        {notice && (
          <div className="notice"><span>{notice}</span><button onClick={() => setNotice('')} aria-label="Cerrar aviso">×</button></div>
        )}
        {section === 'home' && <Home {...shared} />}
        {section === 'draw' && <Proposals {...shared} />}
        {section === 'library' && <LibrarySection {...shared} />}
        {section === 'reviews' && <Reviews {...shared} />}
        {section === 'ideas' && <Ideas {...shared} />}
        {section === 'rules' && <Rules />}
      </main>

      <footer>
        <div className="footer-brand">LECTUCLUB</div>
        <p>No un club de lectura cualquiera</p>
        <span>Hecho con cariño y muchas ganas de leer.</span>
      </footer>

      {detail && (
        <BookDetail
          book={detail}
          reviews={reviews.filter((r) => r.book_id === detail.id)}
          files={files.filter((f) => f.book_id === detail.id)}
          onClose={() => setDetail(null)}
          askPassword={askPassword}
          setNotice={setNotice}
          adminDelete={adminDelete}
        />
      )}
      {passwordPrompt && (
        <PasswordDialog prompt={passwordPrompt} onClose={() => setPasswordPrompt(null)} />
      )}
    </div>
  );
}

function PasswordDialog({ prompt, onClose }) {
  const [password, setPassword] = useState('');
  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-label={prompt.title}>
      <form
        className="dialog"
        onSubmit={(e) => {
          e.preventDefault();
          if (prompt.sessionKey) sessionStorage.setItem(prompt.sessionKey, password);
          onClose();
          prompt.onSubmit(password);
        }}
      >
        <div className="lock-circle"><LockKeyhole /></div>
        <h2>{prompt.title}</h2>
        <label>{prompt.label}
          <input type="password" required autoFocus value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
        <div className="dialog-actions">
          <button type="button" className="soft-button" onClick={onClose}>Cancelar</button>
          <button className="primary">Continuar</button>
        </div>
      </form>
    </div>
  );
}

function ReadingStats({ reviews }) {
  const s = bookStats(reviews);
  if (!s.count) return <p className="muted">Lectura en curso: todavía no hay reseñas.</p>;
  return (
    <div className="reading-stats">
      <div><strong>{s.count}</strong><span>reseñas</span></div>
      <div><strong>{fmtNum(s.average)}/5</strong><span>nota media</span></div>
      <div><strong>{s.avgDays ? `${fmtNum(s.avgDays, 1)} días` : '—'}</strong><span>tiempo medio de lectura</span></div>
      <div><strong>{fmtNum(s.min)}–{fmtNum(s.max)}</strong><span>rango de notas</span></div>
      {s.first && <p className="stats-note">Primera en terminarlo: <b>{s.first.member_name.trim()}</b> · Última: <b>{s.last.member_name.trim()}</b></p>}
    </div>
  );
}

function Home({ selected, readBooks, fanCovers, books, events, reviews, history, agendaMonth, setAgendaMonth, go, setDetail }) {
  const agendaBook = books.find((b) => b.month === agendaMonth);
  const [y, m] = agendaMonth.split('-').map(Number);
  const firstDay = new Date(y, m - 1, 1).getDay();
  const offset = (firstDay + 6) % 7;
  const daysInMonth = new Date(y, m, 0).getDate();
  const cells = [...Array(offset).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];
  const eventsByDay = Object.fromEntries(events.map((e) => [e.event_date, e]));

  function shiftMonth(delta) {
    const d = new Date(y, m - 1 + delta, 1);
    setAgendaMonth(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`);
  }

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow">NUESTRO RINCONCITO DE LECTURA</div>
          <h1>Nuevo mes,<br /><em>nueva aventura</em></h1>
          <p>Un club de lectura, muchas historias y muchas risas.</p>
          <button className="primary" onClick={() => go('draw')}>Propuestas de nueva lectura <span>↗</span></button>
        </div>
        <div className="hero-art" aria-label="Portadas de libros leídos en el club">
          <div className="sun" />
          <div className="cover-fan">
            {fanCovers.map((b, i) => (
              <Cover key={b.id} book={b} className={`fan-${i}`} onClick={() => setDetail(b)} />
            ))}
          </div>
          <div className="hero-note">leer · descubrir · compartir</div>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <div className="eyebrow">AHORA ESTAMOS LEYENDO</div>
            <h2>La lectura del mes</h2>
          </div>
          <span className="month-pill">{monthLabel(selected?.month)}</span>
        </div>
        {selected && (
          <div className="featured">
            <Cover book={selected} className="featured-cover" onClick={() => setDetail(selected)} />
            <div className="featured-info">
              <div className="eyebrow">LECTURA SELECCIONADA</div>
              <h3>{selected.title}</h3>
              <p className="muted">{selected.author}</p>
              {selected.proposed_by && <p>Propuesta ganadora de <b>{selected.proposed_by}</b>.</p>}
              <p>Una nueva historia para leer a nuestro ritmo, anotar, comentar y compartir.</p>
              <button className="text-button" onClick={() => go('library')}>Ir a la biblioteca <span>↗</span></button>
            </div>
          </div>
        )}
      </section>

      <section className="section calendar-section">
        <div className="section-heading">
          <div>
            <div className="eyebrow">NOS VEMOS ENTRE PÁGINAS</div>
            <h2>Agenda del club</h2>
          </div>
          <div className="month-nav">
            <button className="icon-button" onClick={() => shiftMonth(-1)} aria-label="Mes anterior"><ChevronLeft /></button>
            <span className="month-pill">{monthLabel(agendaMonth)}</span>
            <button className="icon-button" onClick={() => shiftMonth(1)} aria-label="Mes siguiente"><ChevronRight /></button>
          </div>
        </div>
        <div className="calendar">
          <div className="calendar-grid weekdays">{['L', 'M', 'X', 'J', 'V', 'S', 'D'].map((x) => <b key={x}>{x}</b>)}</div>
          <div className="calendar-grid">
            {cells.map((d, i) => {
              const iso = d ? `${agendaMonth}-${String(d).padStart(2, '0')}` : null;
              return (
                <div className={`day ${!d ? 'empty' : ''} ${iso && eventsByDay[iso] ? 'has-event' : ''}`} key={i}>
                  {d && <><span>{d}</span>{eventsByDay[iso] && <i />}</>}
                </div>
              );
            })}
          </div>
        </div>
        <div className="event-list">
          {events.filter((e) => e.event_date.startsWith(agendaMonth)).map((e) => (
            <div className="event" key={e.id}>
              <span>{fmtDate(e.event_date)}</span><b>{e.title}</b><small>{e.description}</small>
            </div>
          ))}
        </div>
        {agendaBook ? (
          <div className="agenda-reading">
            <Cover book={agendaBook} className="agenda-cover" onClick={() => setDetail(agendaBook)} />
            <div>
              <div className="eyebrow">LECTURA DE {monthLabel(agendaMonth).toUpperCase()}</div>
              <h3>{agendaBook.title}</h3>
              <p className="muted">{agendaBook.author}{agendaBook.proposed_by ? ` · Propuesta ganadora de ${agendaBook.proposed_by}` : ''}</p>
              <ReadingStats reviews={reviews.filter((r) => r.book_id === agendaBook.id)} />
            </div>
          </div>
        ) : (
          <p className="muted">Todavía no hay lectura elegida para {monthLabel(agendaMonth)}.</p>
        )}
      </section>

      <section className="stats">
        <div><strong>{readBooks.length}</strong><span>libros leídos</span></div>
        <div><strong>{history.length}</strong><span>propuestas ganadoras</span></div>
        <div><strong>{reviews.length}</strong><span>reseñas</span></div>
      </section>
    </>
  );
}

async function downloadFile(file, password, setNotice) {
  if (!supabase) {
    setNotice('La web está en modo lectura: conecta Supabase para descargar (ver README).');
    return;
  }
  const { data, error } = await supabase.functions.invoke('download', {
    body: { fileId: file.id, password },
  });
  if (error || !data?.url) {
    sessionStorage.removeItem('lectuclub-member-password');
    let message = 'No se ha podido descargar el archivo.';
    try {
      const body = await error?.context?.json();
      if (body?.error) message = body.error;
    } catch { /* se queda el mensaje genérico */ }
    setNotice(message);
    return;
  }
  window.open(data.url, '_blank', 'noopener');
}

function FileList({ files, askPassword, setNotice, adminDelete }) {
  if (!files.length) return <p className="muted">Todavía no hay archivos de este libro.</p>;
  return (
    <ul className="file-list">
      {files.map((f) => (
        <li key={f.id}>
          <div>
            <b>{f.format} · {f.language}</b>
            <small>{f.file_name}{f.size_bytes ? ` · ${fmtSize(f.size_bytes)}` : ''}</small>
          </div>
          <div className="file-actions">
            <button
              className="soft-button"
              onClick={() => askPassword({
                title: 'Descargar archivo',
                label: 'Contraseña de lectumiembro',
                sessionKey: 'lectuclub-member-password',
                onSubmit: (password) => downloadFile(f, password, setNotice),
              })}
            >
              <Download size={15} /> Descargar
            </button>
            <button className="icon-button danger" title="Borrar archivo" aria-label="Borrar archivo"
              onClick={() => adminDelete('book_file', f.id, 'el archivo')}>
              <Trash2 size={15} />
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}

function BookDetail({ book, reviews, files, onClose, askPassword, setNotice, adminDelete }) {
  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-label={book.title} onClick={onClose}>
      <div className="dialog detail-dialog" onClick={(e) => e.stopPropagation()}>
        <button className="icon-button dialog-close" onClick={onClose} aria-label="Cerrar"><X /></button>
        <div className="detail-head">
          <Cover book={book} className="detail-cover" onClick={() => {}} />
          <div>
            <div className="eyebrow">
              {book.status === 'read' ? 'LEÍDO' : book.status === 'selected' ? 'LECTURA DEL MES' : 'PROPUESTO'}
              {book.month ? ` · ${monthLabel(book.month).toUpperCase()}` : ''}
            </div>
            <h2>{book.title}</h2>
            <p className="muted">{book.author}</p>
            {book.proposed_by && <p>Propuesta ganadora de <b>{book.proposed_by}</b>.</p>}
            <ReadingStats reviews={reviews} />
          </div>
        </div>
        <h3>Archivos del club</h3>
        <FileList files={files} askPassword={askPassword} setNotice={setNotice} adminDelete={adminDelete} />
      </div>
    </div>
  );
}

function Proposals({ proposals, history, proposalMonth, setProposalMonth, setNotice, busy, setBusy, load, requireConnection, askPassword, adminDelete, setDetail, books }) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [memberName, setMemberName] = useState('');
  const [coverFile, setCoverFile] = useState(null);
  const [voted, setVoted] = useState(() => JSON.parse(localStorage.getItem('lectuclub-voted') || '[]'));
  const monthProposals = proposals.filter((p) => p.month === proposalMonth);
  const alreadyDrawn = history.some((h) => h.month === proposalMonth);

  async function addProposal(e) {
    e.preventDefault();
    if (!requireConnection()) return;
    setBusy(true);
    let coverUrl = null;
    if (coverFile) {
      const path = `${Date.now()}-${coverFile.name.replace(/[^\w.-]+/g, '-')}`;
      const { error } = await supabase.storage.from('portadas').upload(path, coverFile);
      if (!error) {
        coverUrl = supabase.storage.from('portadas').getPublicUrl(path).data.publicUrl;
      }
    }
    if (!coverUrl) coverUrl = await findCover(title.trim(), author.trim());
    const { error } = await supabase.from('proposals').insert({
      title: title.trim(), author: author.trim(), month: proposalMonth,
      member_name: memberName.trim(), cover_url: coverUrl,
    });
    setBusy(false);
    if (error) { setNotice(error.message); return; }
    setNotice('Propuesta añadida. ¡Suerte en el sorteo!');
    setTitle(''); setAuthor(''); setCoverFile(null);
    e.target.reset();
    load();
  }

  async function vote(p) {
    if (!requireConnection()) return;
    const { error } = await supabase.rpc('vote_proposal', { p_proposal_id: p.id });
    if (error) { setNotice(error.message); return; }
    const next = [...voted, p.id];
    setVoted(next);
    localStorage.setItem('lectuclub-voted', JSON.stringify(next));
    setNotice('¡Voto registrado!');
    load();
  }

  function draw() {
    if (!requireConnection()) return;
    askPassword({
      title: 'Realizar sorteo',
      label: 'Contraseña de administradora',
      sessionKey: null,
      onSubmit: async (password) => {
        setBusy(true);
        const { data, error } = await supabase.rpc('draw_monthly_book', { p_month: proposalMonth, p_password: password });
        setBusy(false);
        if (error) { setNotice(error.message); return; }
        setNotice(`¡Libro elegido para ${monthLabel(proposalMonth)}: «${data.title}» de ${data.author}, propuesta de ${data.proposed_by}!`);
        load();
      },
    });
  }

  return (
    <section className="section private-section">
      <div className="eyebrow">LA PRÓXIMA HISTORIA</div>
      <h1>Propuestas &amp; sorteo</h1>
      <p className="intro">Cada mes, una nueva selección de libros. Todas las ideas tienen un lugar en nuestra mesa.</p>

      <div className="month-row">
        <label>Mes de lectura
          <input type="month" value={proposalMonth} onChange={(e) => setProposalMonth(e.target.value)} />
        </label>
      </div>

      <form className="proposal-form" onSubmit={addProposal}>
        <label>Título del libro *
          <input required placeholder="Título del libro" value={title} onChange={(e) => setTitle(e.target.value)} />
        </label>
        <label>Autor/a *
          <input required placeholder="Autor/a" value={author} onChange={(e) => setAuthor(e.target.value)} />
        </label>
        <label>Nombre lectumiembro *
          <input required placeholder="Nombre lectumiembro" value={memberName} onChange={(e) => setMemberName(e.target.value)} />
        </label>
        <label>Portada (opcional)
          <input type="file" accept="image/*" onChange={(e) => setCoverFile(e.target.files[0] || null)} />
          <small>Si no subes ninguna, la buscamos por título y autor/a.</small>
        </label>
        <button className="primary" disabled={busy}><Plus size={16} /> Proponer</button>
      </form>

      <div className="proposal-list">
        {monthProposals.map((p) => (
          <article className="proposal" key={p.id}>
            <Cover book={p} className="proposal-cover" onClick={() => {}} />
            <div className="proposal-info">
              <b>{p.title}</b>
              <small>{p.author} · Propuesto por {p.member_name}</small>
              <small>{p.votes} {p.votes === 1 ? 'voto' : 'votos'}</small>
            </div>
            <div className="file-actions">
              <button className="soft-button" disabled={voted.includes(p.id)} onClick={() => vote(p)}>
                {voted.includes(p.id) ? 'Votado' : 'Votar'}
              </button>
              <button className="icon-button danger" title="Borrar propuesta" aria-label="Borrar propuesta"
                onClick={() => adminDelete('proposal', p.id, 'la propuesta')}>
                <Trash2 size={15} />
              </button>
            </div>
          </article>
        ))}
        {!monthProposals.length && (
          <p className="muted">Aún no hay propuestas para {monthLabel(proposalMonth)}. ¡Sé la primera en compartir una!</p>
        )}
      </div>

      <div className="admin-panel">
        <div className="eyebrow">PANEL DE ADMINISTRACIÓN</div>
        <h3>El momento del sorteo</h3>
        <p>Solo la presidenta puede ejecutar el sorteo, con su contraseña de administradora. Se elegirá una propuesta de {monthLabel(proposalMonth)} al azar y quedará registrada en el historial como lectura del mes.</p>
        {alreadyDrawn
          ? <span className="admin-hint"><Trophy size={15} /> Ya hay lectura elegida para {monthLabel(proposalMonth)}</span>
          : (
            <button className="primary" disabled={busy || !monthProposals.length} onClick={draw}>
              <Shuffle size={16} /> {busy ? 'Sorteando…' : 'Realizar sorteo'}
            </button>
          )}
      </div>

      <h2>Historial de propuestas ganadoras</h2>
      <div className="history-list">
        {[...history].sort((a, b) => b.month.localeCompare(a.month)).map((h) => {
          const book = books.find((b) => b.id === h.book_id) || h;
          return (
            <article className="history-item" key={h.month}>
              <Cover book={book} className="history-cover" onClick={() => book.id && setDetail(book)} />
              <div>
                <span className="month-pill">{monthLabel(h.month)}</span>
                <b>{h.title}</b>
                <small>{h.author} · Propuesta ganadora de {h.proposed_by}</small>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function LibrarySection({ books, files, reviews, setDetail, setNotice, busy, setBusy, load, requireConnection, askPassword, adminDelete }) {
  const [bookChoice, setBookChoice] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [newAuthor, setNewAuthor] = useState('');
  const [file, setFile] = useState(null);
  const [format, setFormat] = useState('EPUB');
  const [language, setLanguage] = useState('Español');

  async function addFile(e) {
    e.preventDefault();
    if (!requireConnection()) return;
    if (!file) { setNotice('Selecciona un archivo.'); return; }
    if (file.size > 20 * 1024 * 1024) { setNotice('El archivo supera los 20 MB.'); return; }
    setBusy(true);
    let bookId = bookChoice;
    if (bookChoice === 'new') {
      const coverUrl = await findCover(newTitle.trim(), newAuthor.trim());
      const { data, error } = await supabase.from('books')
        .insert({ title: newTitle.trim(), author: newAuthor.trim(), status: 'proposed', cover_url: coverUrl })
        .select('id').single();
      if (error) { setBusy(false); setNotice(error.message); return; }
      bookId = data.id;
    }
    const safeName = file.name.replace(/[^\w.-]+/g, '-');
    const path = `libros/${Date.now()}-${safeName}`;
    const { error: uploadError } = await supabase.storage.from('lectuclub').upload(path, file);
    if (uploadError) { setBusy(false); setNotice(uploadError.message); return; }
    const { error } = await supabase.from('book_files').insert({
      book_id: bookId, file_name: file.name, format, language,
      storage_path: path, size_bytes: file.size,
    });
    setBusy(false);
    if (error) { setNotice(error.message); return; }
    setNotice('Archivo añadido a la biblioteca.');
    setFile(null); setNewTitle(''); setNewAuthor('');
    e.target.reset();
    load();
  }

  return (
    <section className="section private-section">
      <div className="eyebrow">NUESTRO ARCHIVO</div>
      <h1>Biblioteca</h1>
      <p className="intro">Todos los libros que han pasado por el club: los leídos, los elegidos y los que nos hicieron soñar. Pincha una portada para ver su detalle y descargar sus archivos con la contraseña de lectumiembro.</p>

      <div className="book-grid">
        {books.map((b) => {
          const s = bookStats(reviews.filter((r) => r.book_id === b.id));
          const bookFiles = files.filter((f) => f.book_id === b.id);
          return (
            <article className="book-card" key={b.id}>
              <Cover book={b} className="book-cover" onClick={() => setDetail(b)} />
              <div className="eyebrow">
                {b.status === 'read' ? 'LEÍDO' : b.status === 'selected' ? 'LECTURA DEL MES' : 'PROPUESTO'}
                {b.month ? ` · ${monthLabel(b.month).toUpperCase()}` : ''}
              </div>
              <h3>{b.title}</h3>
              <p>{b.author}</p>
              {s.average != null && <span className="rating"><Star size={14} fill="currentColor" /> {fmtNum(s.average)}/5 · {s.count} reseñas</span>}
              {bookFiles.length > 0 && (
                <small className="muted">{bookFiles.map((f) => `${f.format} ${f.language}`).join(' · ')}</small>
              )}
            </article>
          );
        })}
      </div>

      <h2>Añadir archivo</h2>
      <form className="form-card" onSubmit={addFile}>
        <label>Libro
          <select required value={bookChoice} onChange={(e) => setBookChoice(e.target.value)}>
            <option value="">Selecciona un libro</option>
            {books.map((b) => <option key={b.id} value={b.id}>{b.title}</option>)}
            <option value="new">＋ Título nuevo…</option>
          </select>
        </label>
        {bookChoice === 'new' && (
          <>
            <label>Título nuevo
              <input required value={newTitle} onChange={(e) => setNewTitle(e.target.value)} />
            </label>
            <label>Autor/a
              <input value={newAuthor} onChange={(e) => setNewAuthor(e.target.value)} />
            </label>
          </>
        )}
        <label>Archivo
          <input required type="file" accept=".epub,.pdf,.mobi,.azw3,.txt,.cbz,.fb2"
            onChange={(e) => setFile(e.target.files[0] || null)} />
        </label>
        <div className="form-row">
          <label>Formato
            <select value={format} onChange={(e) => setFormat(e.target.value)}>
              {['EPUB', 'PDF', 'MOBI', 'AZW3', 'Otro'].map((f) => <option key={f}>{f}</option>)}
            </select>
          </label>
          <label>Idioma
            <select value={language} onChange={(e) => setLanguage(e.target.value)}>
              {['Español', 'Inglés', 'Otro'].map((l) => <option key={l}>{l}</option>)}
            </select>
          </label>
        </div>
        <button className="primary" disabled={busy}><Upload size={16} /> Añadir archivo</button>
      </form>
    </section>
  );
}

function Reviews({ books, reviews, setNotice, busy, setBusy, load, requireConnection, adminDelete }) {
  const [filter, setFilter] = useState('all');
  const [bookId, setBookId] = useState('');
  const [memberName, setMemberName] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [rating, setRating] = useState('');
  const [body, setBody] = useState('');
  const [quote, setQuote] = useState('');

  const visible = reviews.filter((r) => filter === 'all' || r.book_id === filter);
  const bookTitle = (id) => books.find((b) => b.id === id)?.title || '';

  async function addReview(e) {
    e.preventDefault();
    if (!requireConnection()) return;
    const value = Number(String(rating).replace(',', '.'));
    if (!(value >= 1 && value <= 5)) { setNotice('La puntuación tiene que estar entre 1 y 5.'); return; }
    if (endDate < startDate) { setNotice('La fecha de fin no puede ser anterior a la de inicio.'); return; }
    setBusy(true);
    const { error } = await supabase.from('reviews').insert({
      book_id: bookId, member_name: memberName.trim(), start_date: startDate,
      end_date: endDate, rating: value, body: body.trim(), quote: quote.trim(),
    });
    setBusy(false);
    if (error) { setNotice(error.message); return; }
    setNotice('Reseña publicada. ¡Gracias, lectumiembro!');
    setBody(''); setQuote(''); setRating('');
    load();
  }

  return (
    <section className="section private-section">
      <div className="eyebrow">VOCES LECTORAS</div>
      <h1>Reseñas &amp; opiniones</h1>
      <p className="intro">Cada lectura deja algo distinto en cada persona. Este es el espacio para contarlo.</p>

      <form className="form-card review-form" onSubmit={addReview}>
        <label>Libro *
          <select required value={bookId} onChange={(e) => setBookId(e.target.value)}>
            <option value="">Selecciona un libro</option>
            {books.map((b) => <option key={b.id} value={b.id}>{b.title}</option>)}
          </select>
        </label>
        <label>Nombre lectumiembro *
          <input required value={memberName} onChange={(e) => setMemberName(e.target.value)} />
        </label>
        <div className="form-row">
          <label>Fecha inicio lectura *
            <input required type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
          </label>
          <label>Fecha fin lectura *
            <input required type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
          </label>
        </div>
        <label>Del 1 al 5, ¿qué puntuación le das? *
          <input required inputMode="decimal" placeholder="Por ejemplo: 3,75" value={rating}
            onChange={(e) => setRating(e.target.value)} />
        </label>
        <label>De forma breve, ¿qué te ha parecido el libro? Hazme una pequeña reseñita *
          <textarea required rows="4" value={body} onChange={(e) => setBody(e.target.value)}
            placeholder="¿Qué te ha parecido? ¿Qué te ha hecho sentir?" />
        </label>
        <label>Si tuvieras que elegir una frase/cita del libro sería:
          <textarea rows="2" value={quote} onChange={(e) => setQuote(e.target.value)} />
        </label>
        <button className="primary" disabled={busy}>Publicar reseña</button>
      </form>

      <div className="month-row">
        <label>Ver reseñas de
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">Todos los libros</option>
            {books.map((b) => <option key={b.id} value={b.id}>{b.title}</option>)}
          </select>
        </label>
      </div>

      <div className="review-list">
        {visible.map((r) => (
          <article className="review" key={r.id || `${r.book_id}-${r.member_name}-${r.created_at}`}>
            <div className="review-top">
              <b>{bookTitle(r.book_id)}</b>
              <Stars rating={r.rating} />
            </div>
            <p className="review-body">{r.body}</p>
            {r.quote && r.quote.trim() && (
              <blockquote>«{r.quote.trim()}»</blockquote>
            )}
            <div className="review-meta">
              <small>
                {r.member_name.trim()}
                {r.start_date && r.end_date ? ` · Leyó del ${fmtDate(r.start_date)} al ${fmtDate(r.end_date)}` : ''}
              </small>
              {r.id && (
                <button className="icon-button danger" title="Borrar reseña" aria-label="Borrar reseña"
                  onClick={() => adminDelete('review', r.id, 'la reseña')}>
                  <Trash2 size={15} />
                </button>
              )}
            </div>
          </article>
        ))}
        {!visible.length && <p className="muted">Todavía no hay reseñas de este libro.</p>}
      </div>
    </section>
  );
}

function Ideas({ ideas, setNotice, busy, setBusy, load, requireConnection, adminDelete }) {
  const [title, setTitle] = useState('');
  const [memberName, setMemberName] = useState('');

  async function addIdea(e) {
    e.preventDefault();
    if (!requireConnection()) return;
    setBusy(true);
    const { error } = await supabase.from('recommendations')
      .insert({ title: title.trim(), member_name: memberName.trim() });
    setBusy(false);
    if (error) { setNotice(error.message); return; }
    setNotice('Recomendación añadida.');
    setTitle('');
    load();
  }

  return (
    <section className="section private-section">
      <div className="eyebrow">PARA NUESTRA LISTA DE DESEOS</div>
      <h1>Recomendaciones</h1>
      <p className="intro">Libros que alguien del club ha disfrutado y quiere poner en nuestro camino.</p>
      <form className="inline-form" onSubmit={addIdea}>
        <input required placeholder="Título del libro y autor/a" value={title} onChange={(e) => setTitle(e.target.value)} />
        <input placeholder="Nombre lectumiembro" value={memberName} onChange={(e) => setMemberName(e.target.value)} />
        <button className="primary" disabled={busy}><Heart size={16} /> Recomendar</button>
      </form>
      <div className="idea-list">
        {ideas.map((i) => (
          <article className="idea" key={i.id}>
            <Sparkles size={18} />
            <div>
              <b>{i.title}</b>
              {i.member_name && <small>Recomendado por {i.member_name}</small>}
            </div>
            <button className="icon-button danger" title="Borrar recomendación" aria-label="Borrar recomendación"
              onClick={() => adminDelete('recommendation', i.id, 'la recomendación')}>
              <Trash2 size={15} />
            </button>
          </article>
        ))}
        {!ideas.length && <p className="muted">Todavía no hay recomendaciones. ¡Comparte la primera!</p>}
      </div>
    </section>
  );
}

const RULES = [
  ['Compromiso', 'Debe haber compromiso de leer la lectura elegida salga lo que salga. En caso contrario, será motivo de expulsión.'],
  ['Goodreads', 'Todo el que tenga Goodreads tiene que seguir al resto del grupo.'],
  ['Spoilers', 'Los spoilers están prohibidos y duramente penalizados.'],
  ['Empates', 'En caso de empates en decisiones y votaciones, decide la presidenta.'],
  ['Comentarios', 'A lo largo del mes, podremos comentar nuestras sensaciones por el grupo de la lectura (free de spoilers).'],
  ['Reunión final', 'En el día que se elija, comentaremos la lectura del mes y debatiremos sobre su contenido y opiniones (en persona los que puedan, por videollamada el resto).'],
  ['Propuestas', 'Las propuestas que no salgan pueden volver a ser presentadas para la siguiente lectura.'],
  ['Poderes', 'Como presidenta, Marina puede echar del grupo y sancionar lo que quiera y cuando quiera.'],
];

function Rules() {
  return (
    <section className="section private-section rules-section">
      <div className="eyebrow">LECTUCLUB</div>
      <h1>Normas del lectuclub</h1>
      <p className="intro">Siempre sujeta a cambios (por Marina).</p>

      <div className="rules-grid">
        {RULES.map(([title, text], i) => (
          <article className={`rule-card accent-${i % 3}`} key={title}>
            <span className="rule-number">{i + 1}</span>
            <h3>{title.toUpperCase()}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>

      <div className="rule-card accent-0 complaints">
        <h3>QUEJAS / SUGERENCIAS</h3>
        <p>Podéis enviarlas a <a href="mailto:marinabvaz@hotmail.com">marinabvaz@hotmail.com</a>. Igual se tienen en cuenta, o igual no.</p>
      </div>

      <h2>Funcionamiento de las votaciones</h2>
      <p className="muted">Opción 1, a elegir por la presidenta.</p>
      <ol className="steps">
        <li><b>Día 1 · Inicio.</b> Cuando es momento de elegir nueva lectura, se envían durante un día elegido las propuestas hasta las 12 de la noche.</li>
        <li><b>Día 2 · Prórroga.</b> Si alguna de las propuestas ha sido leída por otro miembro que no quiere releerlo, se informa al grupo y se da una prórroga para sustituir la lectura.</li>
        <li className="step-highlight"><b>Día 2 · Votaciones.</b> Se hacen votaciones por rondas hasta decidir la lectura elegida. La ronda final se hace de forma aleatoria. Tendremos una opción de back up por lo que pueda pasar.</li>
        <li><b>Día 2 · Decisión.</b> Cuando se elige la lectura se comunica al grupo junto al calendario de lectura. En caso de que no sea posible obtener el libro, se seleccionará la opción B. Vale leerlo tanto en español, inglés, como en audiolibro.</li>
      </ol>

      <h2>Funcionamiento de la selección random</h2>
      <p className="muted">Opción 2, a elegir por la presidenta. Igual que la opción 1, salvo el paso destacado.</p>
      <ol className="steps">
        <li><b>Día 1 · Inicio.</b> Cuando es momento de elegir nueva lectura, se envían durante un día elegido las propuestas hasta las 12 de la noche.</li>
        <li><b>Día 2 · Prórroga.</b> Si alguna de las propuestas ha sido leída por otro miembro que no quiere releerlo, se informa al grupo y se da una prórroga para sustituir la lectura.</li>
        <li className="step-highlight"><b>Día 2 · Sorteos.</b> Se hacen sorteos aleatorios que se irán informando por rondas. Tendremos una opción de back up por lo que pueda pasar.</li>
        <li><b>Día 2 · Decisión.</b> Cuando se elige la lectura se comunica al grupo junto al calendario de lectura. En caso de que no sea posible obtener el libro, se seleccionará la opción B. Vale leerlo tanto en español, inglés, como en audiolibro.</li>
      </ol>
    </section>
  );
}
