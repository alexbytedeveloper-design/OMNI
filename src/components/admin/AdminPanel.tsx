"use client";
import Img from "../Img";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { IconCheck, IconClose, IconLogout, IconSearch, IconShieldCheck } from "../Icons";
import { useModal } from "../../hooks/useModal";
import { fields, type FieldId } from "../../data/catalog";
import {
  ADMIN_CONTENT_VERSION,
  ADMIN_STORAGE_KEY,
  defaultAdminContent,
  makeId,
  normalizeAdminContent,
  slugify,
  type AdminContent,
  type AdminFaq,
  type AdminNews,
  type AdminProduct,
  type AdminPromo,
} from "../../lib/admin-content";

type TabKey = "products" | "news" | "promos" | "faqs" | "data";
type Status = { kind: "ok" | "error"; text: string };

type Editor =
  | { kind: "product"; original: string | null; draft: AdminProduct }
  | { kind: "news"; original: string | null; draft: AdminNews }
  | { kind: "promo"; original: string | null; draft: AdminPromo }
  | { kind: "faq"; original: string | null; draft: AdminFaq };

const TABS: { id: TabKey; label: string }[] = [
  { id: "products", label: "Productos" },
  { id: "news", label: "Noticias" },
  { id: "promos", label: "Promociones" },
  { id: "faqs", label: "FAQ" },
  { id: "data", label: "Datos" },
];

const PROMO_TYPES: { value: string; label: string }[] = [
  { value: "descuento", label: "Descuento" },
  { value: "licencia-especial", label: "Licencia especial" },
  { value: "bundle", label: "Bundle" },
];

const FIELD_NAME: Record<string, string> = Object.fromEntries(fields.map((field) => [field.id, field.name]));

function formatDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso || "Sin fecha";
  return date.toLocaleString("es-ES", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatShortDate(value: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return value || "Sin fecha";
  const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  return date.toLocaleDateString("es-ES", { day: "2-digit", month: "short", year: "numeric" });
}

function matchesQuery(query: string, values: (string | undefined)[]): boolean {
  const needle = query.trim().toLowerCase();
  if (!needle) return true;
  return values.some((value) => (value || "").toLowerCase().includes(needle));
}

function EditorModal({
  title,
  subtitle,
  submitLabel,
  onClose,
  onSubmit,
  error,
  children,
}: {
  title: string;
  subtitle: string;
  submitLabel: string;
  onClose: () => void;
  onSubmit: (event: React.FormEvent) => void;
  error?: string | null;
  children: React.ReactNode;
}) {
  const panelRef = useModal(true, onClose);
  return (
    <div className="modal-shell" role="presentation">
      <div className="modal-backdrop" onClick={onClose} aria-hidden="true" />
      <div
        className="modal-panel admin-editor-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="admin-editor-title"
        tabIndex={-1}
        ref={panelRef}
      >
        <div className="modal-head">
          <div className="modal-head-brand">
            <div>
              <div className="modal-title" id="admin-editor-title">
                {title}
              </div>
              <div className="modal-sub">{subtitle}</div>
            </div>
          </div>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Cerrar editor">
            <IconClose size={20} />
          </button>
        </div>
        <form className="admin-editor-form" onSubmit={onSubmit} noValidate>
          <div className="modal-body">
            {error && (
              <div className="alert alert--error admin-editor-alert" role="alert">
                {error}
              </div>
            )}
            {children}
          </div>
          <div className="admin-editor-foot">
            <button type="button" className="btn btn--ghost" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="btn btn--primary">
              {submitLabel}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function AdminGate({ text, error = false, onRetry }: { text: string; error?: boolean; onRetry?: () => void }) {
  return (
    <main className="admin-login-shell">
      <div className="card card--static admin-login-card">
        <Img
          className="admin-login-logo"
          src="/brand/omni-logo-horizontal-on-light.svg"
          alt="OMNI"
          width={1053}
          height={348}
          loading="eager"
          decoding="async"
        />
        <h1 className="admin-login-title">Panel de administración</h1>
        <p className="admin-login-text">{text}</p>
        {error && onRetry && (
          <button type="button" className="btn btn--primary" onClick={onRetry}>
            Reintentar
          </button>
        )}
      </div>
    </main>
  );
}

export default function AdminPanel() {
  const [session, setSession] = useState<{ email: string; name: string } | null>(null);
  const [checking, setChecking] = useState(true);
  const [authError, setAuthError] = useState(false);
  const [content, setContent] = useState<AdminContent | null>(null);
  const [tab, setTab] = useState<TabKey>("products");
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<Status | null>(null);
  const [editor, setEditor] = useState<Editor | null>(null);
  const [editorError, setEditorError] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [importText, setImportText] = useState("");
  const [loggingOut, setLoggingOut] = useState(false);

  const checkSession = useCallback(async () => {
    setChecking(true);
    setAuthError(false);
    try {
      const response = await fetch("/api/admin/session", { cache: "no-store", credentials: "same-origin" });
      if (response.status === 401) {
        window.location.replace("/admin/login");
        return;
      }
      if (!response.ok) throw new Error("session");
      const data = await response.json();
      if (!data?.admin) {
        window.location.replace("/admin/login");
        return;
      }
      setSession({
        email: String(data.admin.email || ""),
        name: String(data.admin.name || "Administrador"),
      });
    } catch {
      setAuthError(true);
    } finally {
      setChecking(false);
    }
  }, []);

  useEffect(() => {
    void checkSession();
  }, [checkSession]);

  useEffect(() => {
    let loaded: AdminContent | null = null;
    try {
      const raw = window.localStorage.getItem(ADMIN_STORAGE_KEY);
      if (raw) loaded = normalizeAdminContent(JSON.parse(raw));
    } catch {
      loaded = null;
    }
    if (!loaded) {
      loaded = defaultAdminContent();
      try {
        window.localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(loaded));
      } catch {
        /* Storage blocked: the panel still works in memory for this visit. */
      }
    }
    setContent(loaded);
  }, []);

  useEffect(() => {
    if (!status) return;
    const timer = window.setTimeout(() => setStatus(null), 6000);
    return () => window.clearTimeout(timer);
  }, [status]);

  const saveNext = useCallback((next: AdminContent, message = "Cambios guardados en este navegador.") => {
    const stamped: AdminContent = { ...next, version: ADMIN_CONTENT_VERSION, updatedAt: new Date().toISOString() };
    setContent(stamped);
    try {
      window.localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(stamped));
      setStatus({ kind: "ok", text: message });
    } catch {
      setStatus({
        kind: "error",
        text: "No se pudo guardar en este navegador. Revisa el almacenamiento disponible.",
      });
    }
  }, []);

  const selectTab = (next: TabKey) => {
    setTab(next);
    setQuery("");
    setConfirmReset(false);
  };

  const logout = async () => {
    setLoggingOut(true);
    try {
      await fetch("/api/admin/logout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: "{}",
        credentials: "same-origin",
        cache: "no-store",
      });
    } catch {
      /* The navigation below still clears the admin UI. */
    }
    window.location.assign("/admin/login");
  };

  const openEditor = (next: Editor) => {
    setEditorError(null);
    setEditor(next);
  };

  const closeEditor = () => {
    setEditorError(null);
    setEditor(null);
  };

  const patchDraft = (patch: Record<string, unknown>) => {
    setEditorError(null);
    setEditor((prev) => {
      if (!prev) return prev;
      return { ...prev, draft: { ...prev.draft, ...patch } } as Editor;
    });
  };

  const toggleHighlighted = (slug: string) => {
    if (!content) return;
    const productsList = content.products.map((product) =>
      product.slug === slug ? { ...product, highlighted: !product.highlighted } : product
    );
    saveNext({ ...content, products: productsList }, "Estado de destacado actualizado.");
  };

  const togglePromoActive = (id: string) => {
    if (!content) return;
    const promosList = content.promos.map((promo) =>
      promo.id === id ? { ...promo, active: !promo.active } : promo
    );
    saveNext({ ...content, promos: promosList }, "Estado de la promoción actualizado.");
  };

  const submitEditor = (event: React.FormEvent) => {
    event.preventDefault();
    if (!editor || !content) return;
    setEditorError(null);

    if (editor.kind === "product") {
      const draft = editor.draft;
      if (!draft.name.trim()) {
        setEditorError("El nombre del producto es obligatorio.");
        return;
      }
      const slug = slugify(draft.slug.trim() || draft.name);
      if (content.products.some((item) => item.slug === slug && item.slug !== editor.original)) {
        setEditorError("Ya existe un producto con ese slug.");
        return;
      }
      const item: AdminProduct = {
        ...draft,
        slug,
        name: draft.name.trim(),
        tag: draft.tag.trim(),
        short: draft.short.trim(),
        idealFor: draft.idealFor.trim(),
      };
      const productsList = editor.original
        ? content.products.map((product) => (product.slug === editor.original ? item : product))
        : [...content.products, item];
      saveNext(
        { ...content, products: productsList },
        editor.original ? "Producto actualizado." : "Producto añadido."
      );
      closeEditor();
      return;
    }

    if (editor.kind === "news") {
      const draft = editor.draft;
      if (!draft.title.trim()) {
        setEditorError("El título de la noticia es obligatorio.");
        return;
      }
      const slug = slugify(draft.slug.trim() || draft.title);
      if (content.news.some((item) => item.slug === slug && item.slug !== editor.original)) {
        setEditorError("Ya existe una noticia con ese slug.");
        return;
      }
      const item: AdminNews = {
        ...draft,
        slug,
        title: draft.title.trim(),
        date: draft.date.trim(),
        tag: draft.tag.trim(),
        excerpt: draft.excerpt.trim(),
        image: draft.image.trim(),
      };
      const newsList = editor.original
        ? content.news.map((entry) => (entry.slug === editor.original ? item : entry))
        : [...content.news, item];
      saveNext({ ...content, news: newsList }, editor.original ? "Noticia actualizada." : "Noticia añadida.");
      closeEditor();
      return;
    }

    if (editor.kind === "promo") {
      const draft = editor.draft;
      if (!draft.title.trim()) {
        setEditorError("El título de la promoción es obligatorio.");
        return;
      }
      const item: AdminPromo = {
        ...draft,
        title: draft.title.trim(),
        type: draft.type.trim() || "descuento",
        typeLabel: draft.typeLabel.trim() || draft.type,
        value: draft.value.trim(),
        description: draft.description.trim(),
        appliesTo: draft.appliesTo.trim(),
        conditions: draft.conditions.trim(),
      };
      const promosList = editor.original
        ? content.promos.map((promo) => (promo.id === editor.original ? item : promo))
        : [...content.promos, item];
      saveNext(
        { ...content, promos: promosList },
        editor.original ? "Promoción actualizada." : "Promoción añadida."
      );
      closeEditor();
      return;
    }

    const draft = editor.draft;
    if (!draft.q.trim() || !draft.a.trim()) {
      setEditorError("La pregunta y la respuesta son obligatorias.");
      return;
    }
    const item: AdminFaq = { ...draft, q: draft.q.trim(), a: draft.a.trim() };
    const faqsList = editor.original
      ? content.faqs.map((faq) => (faq.id === editor.original ? item : faq))
      : [...content.faqs, item];
    saveNext({ ...content, faqs: faqsList }, editor.original ? "Pregunta actualizada." : "Pregunta añadida.");
    closeEditor();
  };

  const deleteProduct = (product: AdminProduct) => {
    if (!content) return;
    if (!window.confirm(`¿Eliminar el producto "${product.name}"?`)) return;
    saveNext(
      { ...content, products: content.products.filter((item) => item.slug !== product.slug) },
      "Producto eliminado."
    );
  };

  const deleteNews = (entry: AdminNews) => {
    if (!content) return;
    if (!window.confirm(`¿Eliminar la noticia "${entry.title}"?`)) return;
    saveNext({ ...content, news: content.news.filter((item) => item.slug !== entry.slug) }, "Noticia eliminada.");
  };

  const deletePromo = (promo: AdminPromo) => {
    if (!content) return;
    if (!window.confirm(`¿Eliminar la promoción "${promo.title}"?`)) return;
    saveNext({ ...content, promos: content.promos.filter((item) => item.id !== promo.id) }, "Promoción eliminada.");
  };

  const deleteFaq = (faq: AdminFaq) => {
    if (!content) return;
    if (!window.confirm("¿Eliminar esta pregunta frecuente?")) return;
    saveNext({ ...content, faqs: content.faqs.filter((item) => item.id !== faq.id) }, "Pregunta eliminada.");
  };

  const exportJson = () => {
    if (!content) return;
    const blob = new Blob([JSON.stringify(content, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `omni-contenido-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setStatus({ kind: "ok", text: "Archivo JSON exportado." });
  };

  const importRaw = (raw: string) => {
    if (!raw.trim()) {
      setStatus({ kind: "error", text: "Pega un JSON o elige un archivo para importar." });
      return;
    }
    let parsed: unknown;
    try {
      parsed = JSON.parse(raw);
    } catch {
      setStatus({ kind: "error", text: "El JSON no es válido. Revisa la sintaxis e inténtalo de nuevo." });
      return;
    }
    const next = normalizeAdminContent(parsed);
    if (!next) {
      setStatus({
        kind: "error",
        text: "El JSON debe incluir las secciones products, news, promos y faqs.",
      });
      return;
    }
    saveNext(
      next,
      `Contenido importado: ${next.products.length} productos, ${next.news.length} noticias, ${next.promos.length} promociones y ${next.faqs.length} preguntas.`
    );
    setImportText("");
    setConfirmReset(false);
  };

  const onFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const input = event.currentTarget;
    const file = input.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      importRaw(text);
    } catch {
      setStatus({ kind: "error", text: "No se pudo leer el archivo seleccionado." });
    } finally {
      input.value = "";
    }
  };

  const restoreDefaults = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      return;
    }
    saveNext(defaultAdminContent(), "Contenido restaurado a los valores por defecto.");
    setConfirmReset(false);
  };

  const search = query.trim().toLowerCase();

  const filteredProducts = useMemo(
    () =>
      content
        ? content.products.filter((item) =>
            matchesQuery(query, [item.name, item.slug, item.tag, item.short, item.idealFor, FIELD_NAME[item.field]])
          )
        : [],
    [content, query]
  );
  const filteredNews = useMemo(
    () => (content ? content.news.filter((item) => matchesQuery(query, [item.title, item.slug, item.tag, item.excerpt])) : []),
    [content, query]
  );
  const filteredPromos = useMemo(
    () =>
      content
        ? content.promos.filter((item) =>
            matchesQuery(query, [item.title, item.id, item.typeLabel, item.value, item.description, item.appliesTo])
          )
        : [],
    [content, query]
  );
  const filteredFaqs = useMemo(
    () => (content ? content.faqs.filter((item) => matchesQuery(query, [item.q, item.a])) : []),
    [content, query]
  );

  if (checking) return <AdminGate text="Comprobando la sesión administrativa…" />;
  if (authError) {
    return (
      <AdminGate
        text="No se pudo verificar la sesión con el servidor. Comprueba la conexión e inténtalo de nuevo."
        error
        onRetry={() => void checkSession()}
      />
    );
  }
  if (!session) return <AdminGate text="Redirigiendo al acceso administrativo…" />;
  if (!content) return <AdminGate text="Cargando contenido del panel…" />;

  const counts: Record<TabKey, number | null> = {
    products: content.products.length,
    news: content.news.length,
    promos: content.promos.length,
    faqs: content.faqs.length,
    data: null,
  };
  const highlightedCount = content.products.filter((item) => item.highlighted).length;
  const activePromos = content.promos.filter((item) => item.active).length;
  const serialized = JSON.stringify(content);
  const sizeKb = (new Blob([serialized]).size / 1024).toFixed(1);
  const tabLabel = TABS.find((item) => item.id === tab)?.label ?? "";

  return (
    <div className="admin-page">
      <header className="admin-header">
        <div className="admin-wrap admin-header-inner">
          <a className="admin-brand" href="/" aria-label="OMNI, ir al sitio público">
            <Img
              className="admin-brand-logo"
              src="/brand/omni-logo-horizontal-on-light.svg"
              alt="OMNI"
              width={1053}
              height={348}
              loading="eager"
              decoding="async"
            />
            <span className="admin-brand-tag">Panel de administración</span>
          </a>
          <div className="admin-header-actions">
            <a className="admin-header-link" href="/" target="_blank" rel="noopener noreferrer">
              Ver sitio
            </a>
            <span className="admin-user" title={session.email}>
              {session.name}
            </span>
            <button type="button" className="btn btn--ghost admin-logout" onClick={() => void logout()} disabled={loggingOut}>
              <IconLogout size={16} />
              {loggingOut ? "Saliendo…" : "Cerrar sesión"}
            </button>
          </div>
        </div>
      </header>

      <main className="admin-wrap admin-main">
        <div className="admin-intro">
          <div>
            <h1 className="admin-title">Contenido del sitio</h1>
            <p className="admin-subtitle">
              Gestiona productos destacados, noticias, promociones y preguntas frecuentes en modo demo local.
            </p>
          </div>
          <div className="admin-save-state" role="status">
            <IconShieldCheck size={15} />
            Guardado en este navegador
          </div>
        </div>

        {status && (
          <div
            className={`alert ${status.kind === "ok" ? "alert--ok" : "alert--error"} admin-alert`}
            role={status.kind === "error" ? "alert" : "status"}
          >
            <span>{status.text}</span>
            <button type="button" className="admin-alert-close" onClick={() => setStatus(null)} aria-label="Cerrar aviso">
              <IconClose size={15} />
            </button>
          </div>
        )}

        <section className="admin-stats" aria-label="Estadísticas del contenido">
          <div className="admin-stat">
            <span className="admin-stat-label">Productos</span>
            <strong className="admin-stat-value">{content.products.length}</strong>
          </div>
          <div className="admin-stat">
            <span className="admin-stat-label">Destacados</span>
            <strong className="admin-stat-value">{highlightedCount}</strong>
          </div>
          <div className="admin-stat">
            <span className="admin-stat-label">Noticias</span>
            <strong className="admin-stat-value">{content.news.length}</strong>
          </div>
          <div className="admin-stat">
            <span className="admin-stat-label">Promos activas</span>
            <strong className="admin-stat-value">
              {activePromos}
              <small> / {content.promos.length}</small>
            </strong>
          </div>
          <div className="admin-stat">
            <span className="admin-stat-label">Preguntas FAQ</span>
            <strong className="admin-stat-value">{content.faqs.length}</strong>
          </div>
        </section>

        <nav className="admin-tabs" aria-label="Secciones del panel">
          {TABS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`admin-tab ${tab === item.id ? "is-active" : ""}`}
              aria-current={tab === item.id ? "page" : undefined}
              onClick={() => selectTab(item.id)}
            >
              {item.label}
              {counts[item.id] !== null && <span className="admin-tab-count">{counts[item.id]}</span>}
            </button>
          ))}
        </nav>

        <section className="admin-panel" aria-label={`${tabLabel}`}>
          {tab !== "data" && (
            <div className="admin-panel-head">
              <div>
                <h2 className="admin-panel-title">
                  {tab === "products" && "Productos y catálogo"}
                  {tab === "news" && "Noticias"}
                  {tab === "promos" && "Promociones"}
                  {tab === "faqs" && "Preguntas frecuentes"}
                </h2>
                <p className="admin-panel-text">
                  {tab === "products" && "Destaca productos en la portada y ajusta su etiqueta y descripción corta."}
                  {tab === "news" && "Revisa y edita las noticias que se muestran en la sección de noticias."}
                  {tab === "promos" && "Activa, pausa o edita las promociones vigentes del sitio."}
                  {tab === "faqs" && "Mantén al día las preguntas frecuentes del sitio."}
                </p>
              </div>
              <div className="admin-panel-tools">
                <label className="admin-search">
                  <IconSearch size={16} />
                  <input
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Buscar…"
                    aria-label={`Buscar en ${tabLabel}`}
                  />
                </label>
                {tab === "products" && (
                  <button
                    type="button"
                    className="btn btn--primary admin-add"
                    onClick={() =>
                      openEditor({
                        kind: "product",
                        original: null,
                        draft: {
                          slug: "",
                          name: "",
                          field: fields[0]?.id ?? "ciberseguridad",
                          tag: "",
                          short: "",
                          idealFor: "",
                          highlighted: false,
                        },
                      })
                    }
                  >
                    Añadir producto
                  </button>
                )}
                {tab === "news" && (
                  <button
                    type="button"
                    className="btn btn--primary admin-add"
                    onClick={() =>
                      openEditor({
                        kind: "news",
                        original: null,
                        draft: {
                          slug: "",
                          title: "",
                          date: new Date().toISOString().slice(0, 10),
                          tag: "",
                          excerpt: "",
                          image: "",
                        },
                      })
                    }
                  >
                    Añadir noticia
                  </button>
                )}
                {tab === "promos" && (
                  <button
                    type="button"
                    className="btn btn--primary admin-add"
                    onClick={() =>
                      openEditor({
                        kind: "promo",
                        original: null,
                        draft: {
                          id: makeId("promo"),
                          title: "",
                          type: "descuento",
                          typeLabel: "Descuento",
                          value: "",
                          description: "",
                          appliesTo: "",
                          conditions: "",
                          active: true,
                        },
                      })
                    }
                  >
                    Añadir promoción
                  </button>
                )}
                {tab === "faqs" && (
                  <button
                    type="button"
                    className="btn btn--primary admin-add"
                    onClick={() =>
                      openEditor({
                        kind: "faq",
                        original: null,
                        draft: { id: makeId("faq"), q: "", a: "" },
                      })
                    }
                  >
                    Añadir pregunta
                  </button>
                )}
              </div>
            </div>
          )}

          {tab === "products" && (
            <div className="admin-list">
              {filteredProducts.map((product) => (
                <article key={product.slug} className="admin-item">
                  <div className="admin-item-main">
                    <div className="admin-item-top">
                      <h3 className="admin-item-title">{product.name}</h3>
                      {product.highlighted && <span className="admin-badge admin-badge--accent">Destacado</span>}
                      <span className="admin-badge">{FIELD_NAME[product.field] ?? product.field}</span>
                    </div>
                    <p className="admin-item-text">{product.short || "Sin descripción corta."}</p>
                    <div className="admin-item-meta">
                      <span>slug: {product.slug}</span>
                      {product.tag && <span>Etiqueta: {product.tag}</span>}
                    </div>
                  </div>
                  <div className="admin-item-actions">
                    <button
                      type="button"
                      className="btn btn--ghost admin-btn"
                      onClick={() => toggleHighlighted(product.slug)}
                    >
                      {product.highlighted ? "Quitar destacado" : "Destacar"}
                    </button>
                    <button
                      type="button"
                      className="btn btn--ghost admin-btn"
                      onClick={() => openEditor({ kind: "product", original: product.slug, draft: { ...product } })}
                    >
                      Editar
                    </button>
                    <button
                      type="button"
                      className="btn btn--ghost admin-btn admin-btn--danger"
                      onClick={() => deleteProduct(product)}
                    >
                      Eliminar
                    </button>
                  </div>
                </article>
              ))}
              {filteredProducts.length === 0 && (
                <p className="admin-empty">
                  {search
                    ? `No hay productos que coincidan con "${query.trim()}".`
                    : "Aún no hay productos. Añade el primero para empezar."}
                </p>
              )}
            </div>
          )}

          {tab === "news" && (
            <div className="admin-list">
              {filteredNews.map((entry) => (
                <article key={entry.slug} className="admin-item">
                  <div className="admin-item-main">
                    <div className="admin-item-top">
                      <h3 className="admin-item-title">{entry.title}</h3>
                      {entry.tag && <span className="admin-badge">{entry.tag}</span>}
                    </div>
                    <p className="admin-item-text">{entry.excerpt || "Sin resumen."}</p>
                    <div className="admin-item-meta">
                      <span>slug: {entry.slug}</span>
                      <span>Fecha: {formatShortDate(entry.date)}</span>
                    </div>
                  </div>
                  <div className="admin-item-actions">
                    <button
                      type="button"
                      className="btn btn--ghost admin-btn"
                      onClick={() => openEditor({ kind: "news", original: entry.slug, draft: { ...entry } })}
                    >
                      Editar
                    </button>
                    <button
                      type="button"
                      className="btn btn--ghost admin-btn admin-btn--danger"
                      onClick={() => deleteNews(entry)}
                    >
                      Eliminar
                    </button>
                  </div>
                </article>
              ))}
              {filteredNews.length === 0 && (
                <p className="admin-empty">
                  {search
                    ? `No hay noticias que coincidan con "${query.trim()}".`
                    : "Aún no hay noticias. Añade la primera para empezar."}
                </p>
              )}
            </div>
          )}

          {tab === "promos" && (
            <div className="admin-list">
              {filteredPromos.map((promo) => (
                <article key={promo.id} className="admin-item">
                  <div className="admin-item-main">
                    <div className="admin-item-top">
                      <h3 className="admin-item-title">{promo.title}</h3>
                      <span className={`admin-badge ${promo.active ? "admin-badge--ok" : "admin-badge--off"}`}>
                        {promo.active ? "Activa" : "Pausada"}
                      </span>
                      <span className="admin-badge">{promo.typeLabel || promo.type}</span>
                    </div>
                    <p className="admin-item-text">{promo.description || "Sin descripción."}</p>
                    <div className="admin-item-meta">
                      {promo.value && <span>Valor: {promo.value}</span>}
                      {promo.appliesTo && <span>Aplica a: {promo.appliesTo}</span>}
                      <span>id: {promo.id}</span>
                    </div>
                  </div>
                  <div className="admin-item-actions">
                    <button
                      type="button"
                      className="btn btn--ghost admin-btn"
                      onClick={() => togglePromoActive(promo.id)}
                    >
                      {promo.active ? "Pausar" : "Activar"}
                    </button>
                    <button
                      type="button"
                      className="btn btn--ghost admin-btn"
                      onClick={() => openEditor({ kind: "promo", original: promo.id, draft: { ...promo } })}
                    >
                      Editar
                    </button>
                    <button
                      type="button"
                      className="btn btn--ghost admin-btn admin-btn--danger"
                      onClick={() => deletePromo(promo)}
                    >
                      Eliminar
                    </button>
                  </div>
                </article>
              ))}
              {filteredPromos.length === 0 && (
                <p className="admin-empty">
                  {search
                    ? `No hay promociones que coincidan con "${query.trim()}".`
                    : "Aún no hay promociones. Añade la primera para empezar."}
                </p>
              )}
            </div>
          )}

          {tab === "faqs" && (
            <div className="admin-list">
              {filteredFaqs.map((faq) => (
                <article key={faq.id} className="admin-item">
                  <div className="admin-item-main">
                    <div className="admin-item-top">
                      <h3 className="admin-item-title">{faq.q}</h3>
                    </div>
                    <p className="admin-item-text">{faq.a}</p>
                    <div className="admin-item-meta">
                      <span>id: {faq.id}</span>
                    </div>
                  </div>
                  <div className="admin-item-actions">
                    <button
                      type="button"
                      className="btn btn--ghost admin-btn"
                      onClick={() => openEditor({ kind: "faq", original: faq.id, draft: { ...faq } })}
                    >
                      Editar
                    </button>
                    <button
                      type="button"
                      className="btn btn--ghost admin-btn admin-btn--danger"
                      onClick={() => deleteFaq(faq)}
                    >
                      Eliminar
                    </button>
                  </div>
                </article>
              ))}
              {filteredFaqs.length === 0 && (
                <p className="admin-empty">
                  {search
                    ? `No hay preguntas que coincidan con "${query.trim()}".`
                    : "Aún no hay preguntas frecuentes. Añade la primera para empezar."}
                </p>
              )}
            </div>
          )}

          {tab === "data" && (
            <>
              <div className="admin-data-meta">
                <span>Última actualización: {formatDate(content.updatedAt)}</span>
                <span>Tamaño guardado: {sizeKb} KB</span>
              </div>
              <div className="admin-data-grid">
                <article className="card card--static admin-data-card">
                  <h3>Exportar contenido</h3>
                  <p>
                    Descarga un archivo JSON con los productos, noticias, promociones y preguntas frecuentes actuales.
                  </p>
                  <button type="button" className="btn btn--primary" onClick={exportJson}>
                    Exportar JSON
                  </button>
                </article>

                <article className="card card--static admin-data-card">
                  <h3>Importar contenido</h3>
                  <p>
                    Sube un archivo JSON exportado antes. Se validan las secciones antes de reemplazar el contenido
                    local.
                  </p>
                  <input
                    id="admin-import-file"
                    className="admin-file"
                    type="file"
                    accept=".json,application/json"
                    onChange={(event) => void onFileChange(event)}
                  />
                  <label htmlFor="admin-import-file" className="btn btn--ghost admin-file-label">
                    Elegir archivo JSON
                  </label>
                  <details className="admin-details">
                    <summary>Pegar JSON manualmente</summary>
                    <label className="form-field">
                      <span>Contenido JSON</span>
                      <textarea
                        rows={6}
                        value={importText}
                        onChange={(event) => setImportText(event.target.value)}
                        placeholder='{"version":1,"products":[],"news":[],"promos":[],"faqs":[]}'
                      />
                    </label>
                    <button
                      type="button"
                      className="btn btn--ghost"
                      onClick={() => importRaw(importText)}
                      disabled={!importText.trim()}
                    >
                      Importar texto
                    </button>
                  </details>
                </article>

                <article className="card card--static admin-data-card">
                  <h3>Restaurar por defecto</h3>
                  <p>
                    Devuelve el contenido demo a los valores originales del catálogo y los textos en español. Esta
                    acción reemplaza los cambios locales.
                  </p>
                  <div className="admin-confirm-row">
                    <button
                      type="button"
                      className={`btn ${confirmReset ? "admin-btn--danger-solid" : "btn--ghost"}`}
                      onClick={restoreDefaults}
                    >
                      {confirmReset ? "Confirmar restauración" : "Restaurar contenido"}
                    </button>
                    {confirmReset && (
                      <button type="button" className="btn btn--ghost" onClick={() => setConfirmReset(false)}>
                        Cancelar
                      </button>
                    )}
                  </div>
                </article>
              </div>
            </>
          )}
        </section>
      </main>

      {editor?.kind === "product" && (
        <EditorModal
          title={editor.original ? "Editar producto" : "Nuevo producto"}
          subtitle="Los productos destacados aparecen en la portada y el catálogo."
          submitLabel={editor.original ? "Guardar cambios" : "Añadir producto"}
          onClose={closeEditor}
          onSubmit={submitEditor}
          error={editorError}
        >
          <div className="form">
            <div className="form-row">
              <label className="form-field">
                <span>Nombre</span>
                <input
                  type="text"
                  required
                  value={editor.draft.name}
                  onChange={(event) => patchDraft({ name: event.target.value })}
                />
              </label>
              <label className="form-field">
                <span>Slug</span>
                <input
                  type="text"
                  value={editor.draft.slug}
                  onChange={(event) => patchDraft({ slug: event.target.value })}
                  placeholder="se-genera-del-nombre"
                />
              </label>
            </div>
            <div className="form-row">
              <label className="form-field">
                <span>Campo</span>
                <select
                  value={editor.draft.field}
                  onChange={(event) => patchDraft({ field: event.target.value as FieldId })}
                >
                  {fields.map((field) => (
                    <option key={field.id} value={field.id}>
                      {field.name}
                    </option>
                  ))}
                </select>
              </label>
              <label className="form-field">
                <span>Etiqueta</span>
                <input
                  type="text"
                  value={editor.draft.tag}
                  onChange={(event) => patchDraft({ tag: event.target.value })}
                  placeholder="Ej.: Auditoría continua"
                />
              </label>
            </div>
            <label className="form-field">
              <span>Descripción corta</span>
              <textarea
                rows={3}
                value={editor.draft.short}
                onChange={(event) => patchDraft({ short: event.target.value })}
              />
            </label>
            <label className="form-field">
              <span>Ideal para</span>
              <textarea
                rows={2}
                value={editor.draft.idealFor}
                onChange={(event) => patchDraft({ idealFor: event.target.value })}
              />
            </label>
            <label className="admin-check">
              <input
                type="checkbox"
                checked={editor.draft.highlighted}
                onChange={(event) => patchDraft({ highlighted: event.target.checked })}
              />
              <span>Marcar como producto destacado</span>
            </label>
          </div>
        </EditorModal>
      )}

      {editor?.kind === "news" && (
        <EditorModal
          title={editor.original ? "Editar noticia" : "Nueva noticia"}
          subtitle="Título, fecha, etiqueta y resumen visible en la sección de noticias."
          submitLabel={editor.original ? "Guardar cambios" : "Añadir noticia"}
          onClose={closeEditor}
          onSubmit={submitEditor}
          error={editorError}
        >
          <div className="form">
            <label className="form-field">
              <span>Título</span>
              <input
                type="text"
                required
                value={editor.draft.title}
                onChange={(event) => patchDraft({ title: event.target.value })}
              />
            </label>
            <div className="form-row">
              <label className="form-field">
                <span>Slug</span>
                <input
                  type="text"
                  value={editor.draft.slug}
                  onChange={(event) => patchDraft({ slug: event.target.value })}
                  placeholder="se-genera-del-titulo"
                />
              </label>
              <label className="form-field">
                <span>Fecha</span>
                <input
                  type="date"
                  value={editor.draft.date}
                  onChange={(event) => patchDraft({ date: event.target.value })}
                />
              </label>
            </div>
            <label className="form-field">
              <span>Etiqueta</span>
              <input
                type="text"
                value={editor.draft.tag}
                onChange={(event) => patchDraft({ tag: event.target.value })}
                placeholder="Ej.: Tecnología"
              />
            </label>
            <label className="form-field">
              <span>Resumen</span>
              <textarea
                rows={4}
                value={editor.draft.excerpt}
                onChange={(event) => patchDraft({ excerpt: event.target.value })}
              />
            </label>
            <label className="form-field">
              <span>Imagen (URL)</span>
              <input
                type="url"
                value={editor.draft.image}
                onChange={(event) => patchDraft({ image: event.target.value })}
                placeholder="https://images.unsplash.com/…"
              />
            </label>
          </div>
        </EditorModal>
      )}

      {editor?.kind === "promo" && (
        <EditorModal
          title={editor.original ? "Editar promoción" : "Nueva promoción"}
          subtitle="Define el tipo, valor y condiciones de la promoción."
          submitLabel={editor.original ? "Guardar cambios" : "Añadir promoción"}
          onClose={closeEditor}
          onSubmit={submitEditor}
          error={editorError}
        >
          <div className="form">
            <label className="form-field">
              <span>Título</span>
              <input
                type="text"
                required
                value={editor.draft.title}
                onChange={(event) => patchDraft({ title: event.target.value })}
              />
            </label>
            <div className="form-row">
              <label className="form-field">
                <span>Tipo</span>
                <select
                  value={editor.draft.type}
                  onChange={(event) => {
                    const value = event.target.value;
                    const label = PROMO_TYPES.find((item) => item.value === value)?.label ?? value;
                    patchDraft({ type: value, typeLabel: label });
                  }}
                >
                  {PROMO_TYPES.map((item) => (
                    <option key={item.value} value={item.value}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="form-field">
                <span>Etiqueta del tipo</span>
                <input
                  type="text"
                  value={editor.draft.typeLabel}
                  onChange={(event) => patchDraft({ typeLabel: event.target.value })}
                />
              </label>
            </div>
            <div className="form-row">
              <label className="form-field">
                <span>Valor</span>
                <input
                  type="text"
                  value={editor.draft.value}
                  onChange={(event) => patchDraft({ value: event.target.value })}
                  placeholder="Ej.: 2 meses incluidos"
                />
              </label>
              <label className="form-field">
                <span>Aplica a</span>
                <input
                  type="text"
                  value={editor.draft.appliesTo}
                  onChange={(event) => patchDraft({ appliesTo: event.target.value })}
                />
              </label>
            </div>
            <label className="form-field">
              <span>Descripción</span>
              <textarea
                rows={3}
                value={editor.draft.description}
                onChange={(event) => patchDraft({ description: event.target.value })}
              />
            </label>
            <label className="form-field">
              <span>Condiciones</span>
              <textarea
                rows={3}
                value={editor.draft.conditions}
                onChange={(event) => patchDraft({ conditions: event.target.value })}
              />
            </label>
            <label className="admin-check">
              <input
                type="checkbox"
                checked={editor.draft.active}
                onChange={(event) => patchDraft({ active: event.target.checked })}
              />
              <span>Promoción activa</span>
            </label>
          </div>
        </EditorModal>
      )}

      {editor?.kind === "faq" && (
        <EditorModal
          title={editor.original ? "Editar pregunta" : "Nueva pregunta"}
          subtitle="Pregunta y respuesta que se muestran en la sección de FAQ."
          submitLabel={editor.original ? "Guardar cambios" : "Añadir pregunta"}
          onClose={closeEditor}
          onSubmit={submitEditor}
          error={editorError}
        >
          <div className="form">
            <label className="form-field">
              <span>Pregunta</span>
              <input
                type="text"
                required
                value={editor.draft.q}
                onChange={(event) => patchDraft({ q: event.target.value })}
              />
            </label>
            <label className="form-field">
              <span>Respuesta</span>
              <textarea
                rows={5}
                required
                value={editor.draft.a}
                onChange={(event) => patchDraft({ a: event.target.value })}
              />
            </label>
          </div>
        </EditorModal>
      )}
    </div>
  );
}
