import { useState, useCallback } from "react";

const TEAL = "#028090";
const TEAL_LIGHT = "#E1F5EE";
const TEAL_MID = "#00A896";
const TEAL_DARK = "#085041";
const AMBER = "#F0A500";

const initialData = {
  profil: {
    ad: "Əli Məmmədov", sinif: "9-cu sinif", yas: "15",
    mekteb: "45 nömrəli məktəb", muellim: "Aytən Hüseynova",
    psixoloq: "Leyla Əliyeva", valideyn: "Rauf Məmmədov",
    tarix: "", ehtiyac: "Disleksiya əlamətləri", ehtiyac2: "Riyaziyyatda geri qalma",
    guclu: "Ünsiyyətcil, yaradıcı, şifahi ifadə bacarığı güclüdür, dərslərə maraq göstərir.",
    cetinlik: "Yazılı mətn anlama, riyazi əməliyyatların müstəqil icrası.",
  },
  meqsed: {
    umm1: "Yaşına uyğun mətni müstəqil oxuyub şifahi izah etmək",
    umm2: "4 əməliyyatla standart riyaziyyat məsələlərini müstəqil həll etmək",
    qmm11: "Gündəlik 10 dəqiqəlik yüksək səsli oxu məşqi yerinə yetirilir",
    qmm11o: "Müəllim gündəlik qeyd cədvəli ilə izlər",
    qmm12: "Oxuduğu mətnin 3 əsas fikrini sual-cavab formatında deyir",
    qmm12o: "5 sualdan 3-nə (60%) düzgün cavab = uğur",
    qmm21: "Toplama-çıxma əməllərini şəkil/sxem köməyi ilə həll edir",
    qmm21o: "10 məsələdən 7-sini düzgün həll etmək",
    qmm22: "Çarpma cədvəlini tabloya baxaraq tətbiq edir (9-a qədər)",
    qmm22o: "Cədvəl köməyi ilə 80% düzgünlük",
  },
  tedbir: {
    muellimQeyd: "",
    psixSeans: "1-ci həftə: Diaqnostika & hədəf müzakirəsi\n2-ci həftə: Oxu strategiyaları — SQ3R metodu\n3-cü həftə: Diqqət & özünüidarə texnikaları\n4-cü həftə: İrəliləyişin qiymətləndirilməsi",
    valQeyd: "",
  },
  monitor: {
    checks: Array(8).fill(null),
    indikatorlar: [40, 55, 30, 65, 70],
    umm1ireli: "", umm2ireli: "", qerar: "", qeyd: "",
  },
};

const PAGES = ["profil", "meqsed", "tedbir", "monitor", "sened"];
const PAGE_LABELS = ["Profil", "Məqsədlər", "Tədbirlər", "Monitorinq", "Sənəd"];
const PAGE_ICONS = ["👤", "🎯", "📋", "📊", "📄"];

const MUELLIM_TEDBIR = [
  { n: 1, title: "Əlavə vaxt", desc: "Şagirdə cavab üçün əlavə 30–60 saniyə verilir. Sual verildikdə digər şagirdlərə baxılmır.", freq: "Hər dərs" },
  { n: 2, title: "Tapşırıqları parçalama", desc: "Mürəkkəb tapşırıqlar kiçik hissələrə bölünür. Hər hissə ayrıca izah olunur, ardıcıllıq şəklə çevrilir.", freq: "Hər dərs" },
  { n: 3, title: "Vizual materiallar", desc: "Sxem, cədvəl, şəkil, mind-map formatından istifadə edilir. Sözdən çox görsəllər prioritet götürülür.", freq: "Həftədə 3-5 gün" },
  { n: 4, title: "Fərdi dəstək dərsi", desc: "Dərsdən əvvəl/sonra 15 dəqiqəlik fərdi iş. Çətinlik çəkilən mövzular üzərindən keçilir.", freq: "Həftədə 2 dəfə" },
  { n: 5, title: "Şifahi qiymətləndirmə", desc: "Yazılı testlərə alternativ olaraq şifahi cavab imkanı tanınır. Əsas meyar bilgi, yox yazı deyil.", freq: "Qiymətləndirmədə" },
];

const PSIX_TEDBIR = [
  { n: 1, title: "Fərdi seanslar", desc: "Həftədə 1 seans (30 dəq.). Oxu strategiyaları, diqqəti cəmləmə texnikaları, əzmkarlıq üzrə iş aparılır.", freq: "Həftədə 1 dəfə" },
  { n: 2, title: "Motivasiya işi", desc: "Özünüidarə bacarıqları öyrədilir. Müsbət özünüqiymətləndirmə üçün xüsusi texnikalar tətbiq edilir.", freq: "Seansda" },
  { n: 3, title: "Komanda koordinasiyası", desc: "Müəllim-valideyn əlaqəsini psixoloq koordinasiya edir. Aylıq toplantı vaxtını təşkil edir.", freq: "Ayda 1 dəfə" },
  { n: 4, title: "FTP qiymətləndirilməsi", desc: "Ayda bir dəfə FTP irəliləyişinin qiymətləndirilməsi aparılır, hesabat hazırlanır.", freq: "Ayda 1 dəfə" },
];

const VAL_TEDBIR = [
  { n: 1, title: "Evdə oxu məşqi", desc: "Hər axşam 10-15 dəqiqə şagirdin yanında oturaq oxu məşqi. Kitab seçimini uşaqla birlikdə edin.", freq: "Hər gün" },
  { n: 2, title: "Müsbət dəstək", desc: "Uşağın müsbət cəhətlərini mütəmadi qeyd edin. Müqayisə etməyin, 'cəhd et' mühiti yaradın.", freq: "Hər gün" },
  { n: 3, title: "Müəllimlə əlaqə", desc: "Həftəlik qısa məlumat mübadiləsi (WhatsApp/dəftərxana). Evdəki müşahidələri paylaşın.", freq: "Həftədə 1 dəfə" },
  { n: 4, title: "Toplantılara qatılım", desc: "Aylıq FTP nəzərdən keçirmə toplantısına iştirak edin. Bu, planın effektivliyini artıran ən vacib addımdır.", freq: "Ayda 1 dəfə" },
];

const INDIKATORLAR = [
  { ad: "Oxu sürəti", olcu: "Dəq/söz sayı", hedef: "+10 söz/ay" },
  { ad: "Anlama dərəcəsi", olcu: "5 sualdan cavab", hedef: "60% (3/5)" },
  { ad: "Riyaziyyat", olcu: "Müstəqil həll faizi", hedef: "+15%/ay" },
  { ad: "Dərsdə iştirak", olcu: "Aktiv iştirak", hedef: "≥3/həftə" },
  { ad: "Ev tapşırığı", olcu: "Tamamlanma faizi", hedef: "≥70%" },
];

const MON_ROWS = [
  "Oxu məşqi (müəllim)",
  "Oxu məşqi (valideyn)",
  "Riyaziyyat tapşırığı",
  "Psixoloq seansı",
  "Anlama sualları",
  "Fərdi dəstək dərsi",
  "Valideyn geri bildirimi",
  "Ümumi müşahidə qeydi",
];

const s = {
  app: { fontFamily: "'Georgia', 'Cambria', serif", maxWidth: 820, margin: "0 auto", padding: "0 0 3rem" },
  header: { background: TEAL, color: "#fff", padding: "1.5rem 2rem", borderRadius: "0 0 16px 16px", marginBottom: "1.5rem" },
  h1: { fontSize: 26, fontWeight: 700, margin: 0, letterSpacing: -0.5 },
  hsub: { fontSize: 13, opacity: 0.75, marginTop: 4, fontFamily: "'Calibri', sans-serif" },
  tabs: { display: "flex", gap: 4, padding: "0 1rem", marginBottom: "1.5rem", borderBottom: `2px solid ${TEAL_LIGHT}` },
  tab: (active) => ({
    padding: "10px 16px", fontSize: 13, fontWeight: active ? 600 : 400,
    cursor: "pointer", border: "none", background: "none",
    color: active ? TEAL : "#666",
    borderBottom: `2px solid ${active ? TEAL : "transparent"}`,
    marginBottom: -2, transition: "all .2s", fontFamily: "'Calibri', sans-serif",
  }),
  section: { background: "#fff", border: `1px solid ${TEAL_LIGHT}`, borderRadius: 12, padding: "1.25rem 1.5rem", marginBottom: "1rem" },
  secTitle: { fontSize: 14, fontWeight: 600, color: TEAL, marginBottom: 14, display: "flex", alignItems: "center", gap: 6, fontFamily: "'Calibri', sans-serif" },
  row2: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 },
  fg: { display: "flex", flexDirection: "column", gap: 4 },
  label: { fontSize: 11, color: "#666", fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5, fontFamily: "'Calibri', sans-serif" },
  input: { width: "100%", padding: "8px 10px", border: `1px solid ${TEAL_LIGHT}`, borderRadius: 8, fontSize: 13, fontFamily: "'Calibri', sans-serif", background: "#fff", color: "#222", outline: "none", boxSizing: "border-box" },
  textarea: { width: "100%", padding: "8px 10px", border: `1px solid ${TEAL_LIGHT}`, borderRadius: 8, fontSize: 13, fontFamily: "'Calibri', sans-serif", background: "#fff", color: "#222", resize: "vertical", minHeight: 72, outline: "none", boxSizing: "border-box" },
  select: { width: "100%", padding: "8px 10px", border: `1px solid ${TEAL_LIGHT}`, borderRadius: 8, fontSize: 13, fontFamily: "'Calibri', sans-serif", background: "#fff", color: "#222", outline: "none" },
  ummCard: { border: `1px solid ${TEAL_LIGHT}`, borderRadius: 10, overflow: "hidden", marginBottom: 12 },
  ummHead: (bg) => ({ background: bg, color: "#fff", padding: "10px 14px", fontSize: 13, fontWeight: 600, display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: "'Calibri', sans-serif" }),
  ummBody: { padding: "12px 14px" },
  qmmGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 10 },
  qmmItem: { background: TEAL_LIGHT, borderRadius: 8, padding: "10px 12px" },
  qmmLabel: { fontSize: 11, color: TEAL_DARK, fontWeight: 700, marginBottom: 5, fontFamily: "'Calibri', sans-serif" },
  qmmInput: { width: "100%", border: "1px solid #b2dfdb", borderRadius: 6, padding: "5px 8px", fontSize: 12, fontFamily: "'Calibri', sans-serif", background: "#fff", color: "#222", resize: "vertical", outline: "none", boxSizing: "border-box" },
  roleTabs: { display: "flex", gap: 6, marginBottom: 12 },
  rtab: (active) => ({ padding: "6px 14px", fontSize: 12, fontWeight: 500, cursor: "pointer", border: `1px solid ${active ? TEAL : TEAL_LIGHT}`, borderRadius: 20, background: active ? TEAL : "#fff", color: active ? "#fff" : "#666", fontFamily: "'Calibri', sans-serif", transition: "all .2s" }),
  tItem: { display: "flex", alignItems: "flex-start", gap: 10, padding: "10px 0", borderBottom: `1px solid ${TEAL_LIGHT}` },
  tNum: { width: 24, height: 24, borderRadius: "50%", background: TEAL, color: "#fff", fontSize: 11, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1, fontFamily: "'Calibri', sans-serif" },
  tText: { flex: 1, fontSize: 13, color: "#333", lineHeight: 1.5, fontFamily: "'Calibri', sans-serif" },
  tFreq: { fontSize: 11, color: TEAL, fontWeight: 600, whiteSpace: "nowrap", marginTop: 2, fontFamily: "'Calibri', sans-serif" },
  statRow: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, marginBottom: "1rem" },
  stat: { background: TEAL_LIGHT, borderRadius: 10, padding: "12px 14px" },
  statVal: { fontSize: 26, fontWeight: 700, color: TEAL },
  statLbl: { fontSize: 11, color: TEAL_DARK, marginTop: 2, fontFamily: "'Calibri', sans-serif" },
  monGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 },
  monWeek: { border: `1px solid ${TEAL_LIGHT}`, borderRadius: 10, overflow: "hidden" },
  monHead: { background: TEAL_MID, color: "#fff", padding: "8px 12px", fontSize: 12, fontWeight: 600, fontFamily: "'Calibri', sans-serif" },
  monRow: (even) => ({ display: "flex", alignItems: "center", gap: 6, padding: "7px 10px", borderBottom: `1px solid ${TEAL_LIGHT}`, fontSize: 12, background: even ? TEAL_LIGHT : "#fff", fontFamily: "'Calibri', sans-serif" }),
  checkBtn: (state) => ({
    width: 26, height: 26, borderRadius: "50%", border: `1px solid ${state === "ok" ? "#1D9E75" : state === "no" ? "#E24B4A" : TEAL_LIGHT}`,
    background: state === "ok" ? "#1D9E75" : state === "no" ? "#E24B4A" : "#fff",
    color: state ? "#fff" : "#aaa", cursor: "pointer", fontSize: 13, display: "flex", alignItems: "center", justifyContent: "center",
  }),
  indRow: (even) => ({ display: "grid", gridTemplateColumns: "1.8fr 1.5fr 1fr 2fr", gap: 8, padding: "8px", background: even ? TEAL_LIGHT : "#fff", borderBottom: `1px solid ${TEAL_LIGHT}`, alignItems: "center", fontSize: 12, fontFamily: "'Calibri', sans-serif" }),
  progressBar: { height: 6, background: "#e0f2f1", borderRadius: 3, overflow: "hidden", marginTop: 4 },
  progressFill: (pct) => ({ height: "100%", width: `${pct}%`, background: TEAL, borderRadius: 3, transition: "width .4s" }),
  alert: { background: TEAL_LIGHT, borderLeft: `3px solid ${TEAL}`, borderRadius: "0 8px 8px 0", padding: "9px 14px", fontSize: 12, color: TEAL_DARK, marginBottom: 12, fontFamily: "'Calibri', sans-serif" },
  actions: { display: "flex", gap: 10, marginTop: "1.25rem", justifyContent: "flex-end" },
  btnPri: { background: TEAL, color: "#fff", border: "none", padding: "10px 20px", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "'Calibri', sans-serif" },
  btnSec: { background: "#fff", color: "#333", border: `1px solid ${TEAL_LIGHT}`, padding: "10px 20px", borderRadius: 8, fontSize: 13, cursor: "pointer", fontFamily: "'Calibri', sans-serif" },
  docSec: { border: `1px solid ${TEAL_LIGHT}`, borderRadius: 10, marginBottom: 12, overflow: "hidden" },
  docHead: { background: TEAL, color: "#fff", padding: "9px 14px", fontSize: 13, fontWeight: 600, fontFamily: "'Calibri', sans-serif" },
  docBody: { padding: "12px 14px", fontSize: 12, color: "#333", lineHeight: 1.7, fontFamily: "'Calibri', sans-serif" },
  docRow: { display: "flex", gap: 4, padding: "4px 0", borderBottom: `1px solid ${TEAL_LIGHT}` },
  docKey: { color: "#666", minWidth: 140, fontWeight: 600 },
  sigGrid: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8, marginTop: 10 },
  sigBox: { border: `1px solid ${TEAL_LIGHT}`, borderRadius: 8, padding: "10px", textAlign: "center" },
  sigName: { fontSize: 11, fontWeight: 700, color: TEAL, marginBottom: 6, fontFamily: "'Calibri', sans-serif" },
  sigLine: { borderBottom: `1px solid #ccc`, margin: "20px 8px 4px", fontFamily: "'Calibri', sans-serif" },
  badge: { display: "inline-block", padding: "2px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600, background: "rgba(255,255,255,.2)", color: "#fff", fontFamily: "'Calibri', sans-serif" },
};

function Field({ label, id, value, onChange, type = "input", placeholder = "", full = false, options = [] }) {
  return (
    <div style={{ ...s.fg, gridColumn: full ? "1 / -1" : undefined }}>
      <label style={s.label}>{label}</label>
      {type === "textarea" ? (
        <textarea id={id} style={s.textarea} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} />
      ) : type === "select" ? (
        <select id={id} style={s.select} value={value} onChange={e => onChange(e.target.value)}>
          {options.map(o => <option key={o}>{o}</option>)}
        </select>
      ) : (
        <input id={id} type={type} style={s.input} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} />
      )}
    </div>
  );
}

function TedbirList({ items }) {
  return (
    <div>
      {items.map((item, i) => (
        <div key={i} style={{ ...s.tItem, ...(i === items.length - 1 ? { borderBottom: "none" } : {}) }}>
          <div style={s.tNum}>{item.n}</div>
          <div style={s.tText}><strong>{item.title}:</strong> {item.desc}</div>
          <div style={s.tFreq}>{item.freq}</div>
        </div>
      ))}
    </div>
  );
}

export default function FTPApp() {
  const [page, setPage] = useState("profil");
  const [role, setRole] = useState("muellim");
  const [data, setData] = useState(initialData);

  const setP = useCallback((section, key, val) => {
    setData(d => ({ ...d, [section]: { ...d[section], [key]: val } }));
  }, []);

  const setCheck = (i, val) => {
    const checks = [...data.monitor.checks];
    checks[i] = checks[i] === val ? null : val;
    setData(d => ({ ...d, monitor: { ...d.monitor, checks } }));
  };

  const setInd = (i, val) => {
    const indikatorlar = [...data.monitor.indikatorlar];
    indikatorlar[i] = val;
    setData(d => ({ ...d, monitor: { ...d.monitor, indikatorlar } }));
  };

  const mon = data.monitor;
  const okCount = mon.checks.filter(c => c === "ok").length;
  const noCount = mon.checks.filter(c => c === "no").length;
  const doneCount = okCount + noCount;

  const { profil: pr, meqsed: mq, tedbir: td } = data;

  return (
    <div style={s.app}>
      <div style={s.header}>
        <h1 style={s.h1}>📘 FTP — Fərdi Tədris Planı</h1>
        <p style={s.hsub}>Məqsəd · Tədbirlər · Monitorinq · Sənəd</p>
      </div>

      <div style={s.tabs}>
        {PAGES.map((p, i) => (
          <button key={p} style={s.tab(page === p)} onClick={() => setPage(p)}>
            {PAGE_ICONS[i]} {PAGE_LABELS[i]}
          </button>
        ))}
      </div>

      <div style={{ padding: "0 1rem" }}>

        {/* ── PROFİL ── */}
        {page === "profil" && (
          <>
            <div style={s.section}>
              <div style={s.secTitle}>👤 Şagird məlumatları</div>
              <div style={s.row2}>
                <Field label="Ad, Soyad" id="ad" value={pr.ad} onChange={v => setP("profil","ad",v)} placeholder="Əli Məmmədov" />
                <Field label="Sinif" id="sinif" type="select" value={pr.sinif} onChange={v => setP("profil","sinif",v)}
                  options={["1-ci sinif","2-ci sinif","3-cü sinif","4-cü sinif","5-ci sinif","6-cı sinif","7-ci sinif","8-ci sinif","9-cu sinif","10-cu sinif","11-ci sinif"]} />
                <Field label="Yaş" id="yas" type="number" value={pr.yas} onChange={v => setP("profil","yas",v)} placeholder="15" />
                <Field label="Məktəb" id="mekteb" value={pr.mekteb} onChange={v => setP("profil","mekteb",v)} placeholder="Məktəb adı" />
                <Field label="Müəllim" id="muellim" value={pr.muellim} onChange={v => setP("profil","muellim",v)} placeholder="Müəllimin adı" />
                <Field label="Psixoloq" id="psixolog" value={pr.psixoloq} onChange={v => setP("profil","psixoloq",v)} placeholder="Psixoloq adı" />
                <Field label="Valideyn" id="valideyn" value={pr.valideyn} onChange={v => setP("profil","valideyn",v)} placeholder="Valideynin adı" />
                <Field label="Planın tarixi" id="tarix" type="date" value={pr.tarix} onChange={v => setP("profil","tarix",v)} />
              </div>
            </div>
            <div style={s.section}>
              <div style={s.secTitle}>📝 Xüsusi ehtiyac</div>
              <div style={s.row2}>
                <Field label="Xüsusi ehtiyac növü" id="ehtiyac" type="select" value={pr.ehtiyac} onChange={v => setP("profil","ehtiyac",v)}
                  options={["Disleksiya əlamətləri","Disdiqrafiya","Diqqət çatışmazlığı (DEHB)","Nitq çətinlikləri","Riyaziyyatda geri qalma","Ümumi inkişaf geriləməsi","Digər"]} />
                <Field label="İkinci ehtiyac (varsa)" id="ehtiyac2" value={pr.ehtiyac2} onChange={v => setP("profil","ehtiyac2",v)} placeholder="məs. riyaziyyatda geri qalma" />
                <Field label="Güclü tərəflər" id="guclu" type="textarea" value={pr.guclu} onChange={v => setP("profil","guclu",v)} placeholder="Şagirdin güclü cəhətlərini yazın..." full />
                <Field label="Çətinlik sahələri" id="cetinlik" type="textarea" value={pr.cetinlik} onChange={v => setP("profil","cetinlik",v)} placeholder="Çətinlik yaşanan sahələr..." full />
              </div>
            </div>
            <div style={s.actions}>
              <button style={s.btnPri} onClick={() => setPage("meqsed")}>Məqsədlərə keç →</button>
            </div>
          </>
        )}

        {/* ── MƏQSƏDLƏR ── */}
        {page === "meqsed" && (
          <>
            <div style={s.alert}>ℹ️ Hər uzunmüddətli məqsəd üçün 2 qısamüddətli məqsəd daxil edin.</div>
            {[
              { key: "umm1", q1: "qmm11", q1o: "qmm11o", q2: "qmm12", q2o: "qmm12o", label: "UMM 1 — Uzunmüddətli Məqsəd 1", bg: TEAL, ph: "məs. Yaşına uyğun mətni müstəqil oxuyub izah etmək" },
              { key: "umm2", q1: "qmm21", q1o: "qmm21o", q2: "qmm22", q2o: "qmm22o", label: "UMM 2 — Uzunmüddətli Məqsəd 2", bg: TEAL_MID, ph: "məs. Riyaziyyat məsələlərini müstəqil həll etmək" },
            ].map(u => (
              <div key={u.key} style={s.ummCard}>
                <div style={s.ummHead(u.bg)}>
                  <span>{u.label}</span>
                  <span style={s.badge}>Tədris ili sonu</span>
                </div>
                <div style={s.ummBody}>
                  <div style={s.fg}>
                    <label style={s.label}>Məqsəd mətni</label>
                    <textarea style={s.textarea} value={mq[u.key]} onChange={e => setP("meqsed", u.key, e.target.value)} placeholder={u.ph} />
                  </div>
                  <div style={s.qmmGrid}>
                    {[{ k: u.q1, ko: u.q1o, lbl: "QMM — 2 Həftə ərzində" }, { k: u.q2, ko: u.q2o, lbl: "QMM — 1 Ay ərzində" }].map(q => (
                      <div key={q.k} style={s.qmmItem}>
                        <div style={s.qmmLabel}>{q.lbl}</div>
                        <textarea style={{ ...s.qmmInput, marginBottom: 6 }} rows={2} value={mq[q.k]} onChange={e => setP("meqsed", q.k, e.target.value)} placeholder="Qısamüddətli məqsəd..." />
                        <input style={s.qmmInput} value={mq[q.ko]} onChange={e => setP("meqsed", q.ko, e.target.value)} placeholder="Ölçmə meyarı..." />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
            <div style={s.actions}>
              <button style={s.btnSec} onClick={() => setPage("profil")}>← Geri</button>
              <button style={s.btnPri} onClick={() => setPage("tedbir")}>Tədbirlərə keç →</button>
            </div>
          </>
        )}

        {/* ── TƏDBİRLƏR ── */}
        {page === "tedbir" && (
          <>
            <div style={s.roleTabs}>
              {[["muellim","🏫 Müəllim"],["psixolog","🧠 Psixoloq"],["valideyn","👨‍👩‍👦 Valideyn"]].map(([k,l]) => (
                <button key={k} style={s.rtab(role === k)} onClick={() => setRole(k)}>{l}</button>
              ))}
            </div>

            {role === "muellim" && (
              <div style={s.section}>
                <div style={s.secTitle}>🏫 Müəllim tədbirləri</div>
                <TedbirList items={MUELLIM_TEDBIR} />
                <div style={{ marginTop: 12 }}>
                  <label style={s.label}>Əlavə müəllim qeydi</label>
                  <textarea style={{ ...s.textarea, marginTop: 4 }} value={td.muellimQeyd} onChange={e => setP("tedbir","muellimQeyd",e.target.value)} placeholder="Xüsusi qeydlər..." />
                </div>
              </div>
            )}

            {role === "psixolog" && (
              <div style={s.section}>
                <div style={s.secTitle}>🧠 Psixoloq tədbirləri</div>
                <TedbirList items={PSIX_TEDBIR} />
                <div style={{ marginTop: 12 }}>
                  <label style={s.label}>Aylıq seans mövzuları</label>
                  <textarea style={{ ...s.textarea, marginTop: 4 }} value={td.psixSeans} onChange={e => setP("tedbir","psixSeans",e.target.value)} placeholder="1-ci həftə: ..." />
                </div>
              </div>
            )}

            {role === "valideyn" && (
              <div style={s.section}>
                <div style={s.secTitle}>👨‍👩‍👦 Valideyn tədbirləri</div>
                <TedbirList items={VAL_TEDBIR} />
                <div style={{ marginTop: 12 }}>
                  <label style={s.label}>Valideyn xüsusi qeydi</label>
                  <textarea style={{ ...s.textarea, marginTop: 4 }} value={td.valQeyd} onChange={e => setP("tedbir","valQeyd",e.target.value)} placeholder="Xüsusi qeydlər..." />
                </div>
              </div>
            )}

            <div style={s.actions}>
              <button style={s.btnSec} onClick={() => setPage("meqsed")}>← Geri</button>
              <button style={s.btnPri} onClick={() => setPage("monitor")}>Monitorinqə keç →</button>
            </div>
          </>
        )}

        {/* ── MONİTORİNQ ── */}
        {page === "monitor" && (
          <>
            <div style={s.statRow}>
              <div style={s.stat}><div style={s.statVal}>{doneCount}/8</div><div style={s.statLbl}>Tamamlanan yoxlama</div></div>
              <div style={s.stat}><div style={{ ...s.statVal, color: "#1D9E75" }}>{okCount}</div><div style={s.statLbl}>Uğurlu nəticə ✓</div></div>
              <div style={s.stat}><div style={{ ...s.statVal, color: "#E24B4A" }}>{noCount}</div><div style={s.statLbl}>Diqqət tələb edir ✗</div></div>
            </div>

            <div style={s.section}>
              <div style={s.secTitle}>📅 2 Həftəlik monitorinq</div>
              <div style={s.monGrid}>
                {[0, 1].map(w => (
                  <div key={w} style={s.monWeek}>
                    <div style={s.monHead}>{w === 0 ? "1-ci Həftə" : "2-ci Həftə"}</div>
                    {MON_ROWS.slice(w * 4, w * 4 + 4).map((label, ri) => {
                      const idx = w * 4 + ri;
                      return (
                        <div key={idx} style={{ ...s.monRow(ri % 2 === 1), ...(ri === 3 ? { borderBottom: "none" } : {}) }}>
                          <span style={{ flex: 1 }}>{label}</span>
                          <div style={{ display: "flex", gap: 4 }}>
                            <button style={s.checkBtn(mon.checks[idx] === "ok" ? "ok" : null)} onClick={() => setCheck(idx, "ok")} title="Bəli">✓</button>
                            <button style={s.checkBtn(mon.checks[idx] === "no" ? "no" : null)} onClick={() => setCheck(idx, "no")} title="Xeyr">✗</button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>

            <div style={s.section}>
              <div style={s.secTitle}>📊 Qiymətləndirmə indikatorları</div>
              <div style={{ border: `1px solid ${TEAL_LIGHT}`, borderRadius: 8, overflow: "hidden" }}>
                <div style={{ ...s.indRow(false), background: TEAL, color: "#fff", fontWeight: 600 }}>
                  <span>İndikator</span><span>Ölçmə üsulu</span><span>Hədəf</span><span>Cari faiz</span>
                </div>
                {INDIKATORLAR.map((ind, i) => (
                  <div key={i} style={s.indRow(i % 2 === 1)}>
                    <span style={{ fontWeight: 500 }}>{ind.ad}</span>
                    <span style={{ color: "#555" }}>{ind.olcu}</span>
                    <span style={{ color: TEAL, fontWeight: 600 }}>{ind.hedef}</span>
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <input type="range" min={0} max={100} step={1} value={mon.indikatorlar[i]} onChange={e => setInd(i, Number(e.target.value))} style={{ flex: 1, accentColor: TEAL }} />
                        <span style={{ minWidth: 32, fontWeight: 600, color: TEAL, fontSize: 12 }}>{mon.indikatorlar[i]}%</span>
                      </div>
                      <div style={s.progressBar}><div style={s.progressFill(mon.indikatorlar[i])} /></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div style={s.section}>
              <div style={s.secTitle}>📝 Aylıq müşahidə qeydi</div>
              <div style={s.row2}>
                <Field label="UMM 1 irəliləyiş" type="select" value={mon.umm1ireli} onChange={v => setData(d => ({ ...d, monitor: { ...d.monitor, umm1ireli: v } }))}
                  options={["Seçin","Yaxşı irəliləyiş","Orta irəliləyiş","Zəif irəliləyiş","Geriləmə"]} />
                <Field label="UMM 2 irəliləyiş" type="select" value={mon.umm2ireli} onChange={v => setData(d => ({ ...d, monitor: { ...d.monitor, umm2ireli: v } }))}
                  options={["Seçin","Yaxşı irəliləyiş","Orta irəliləyiş","Zəif irəliləyiş","Geriləmə"]} />
                <Field label="Növbəti ay qərar" type="select" value={mon.qerar} onChange={v => setData(d => ({ ...d, monitor: { ...d.monitor, qerar: v } }))}
                  options={["Seçin","Planı davam et","Planı düzəlt","Yenidən qiymətləndir","Komanda toplantısı çağır"]} />
                <Field label="Ümumi müşahidə" type="textarea" value={mon.qeyd} onChange={v => setData(d => ({ ...d, monitor: { ...d.monitor, qeyd: v } }))} placeholder="Aylıq ümumi qeydlər..." full />
              </div>
            </div>

            <div style={s.actions}>
              <button style={s.btnSec} onClick={() => setPage("tedbir")}>← Geri</button>
              <button style={s.btnPri} onClick={() => setPage("sened")}>Sənədi hazırla →</button>
            </div>
          </>
        )}

        {/* ── SƏNƏD ── */}
        {page === "sened" && (
          <>
            <div style={s.alert}>🖨️ FTP sənədi avtomatik olaraq doldurulmuş məlumatlar əsasında formalaşır.</div>

            <div style={s.docSec}>
              <div style={s.docHead}>Səhifə 1 — Ümumi Məlumat və Məqsədlər</div>
              <div style={s.docBody}>
                {[["Ad, Soyad", pr.ad || "—"],["Sinif", pr.sinif],["Yaş", pr.yas || "—"],["Məktəb", pr.mekteb || "—"],["Müəllim", pr.muellim || "—"],["Psixoloq", pr.psixoloq || "—"],["Valideyn", pr.valideyn || "—"],["Xüsusi ehtiyac", pr.ehtiyac],["Planın tarixi", pr.tarix || "—"]].map(([k, v]) => (
                  <div key={k} style={s.docRow}><span style={s.docKey}>{k}:</span><span>{v}</span></div>
                ))}

                <div style={{ marginTop: 12 }}>
                  <div style={{ fontWeight: 600, color: "#1E8449", marginBottom: 4 }}>Güclü tərəflər</div>
                  <div>{pr.guclu || "—"}</div>
                </div>
                <div style={{ marginTop: 10 }}>
                  <div style={{ fontWeight: 600, color: "#C0392B", marginBottom: 4 }}>Ehtiyac sahələri</div>
                  <div>{pr.cetinlik || "—"}</div>
                </div>
                <div style={{ marginTop: 10 }}>
                  <div style={{ fontWeight: 600, color: TEAL, marginBottom: 6 }}>Uzunmüddətli məqsədlər</div>
                  {[["UMM 1", mq.umm1], ["UMM 2", mq.umm2]].map(([k, v]) => (
                    <div key={k} style={{ display: "flex", gap: 8, marginBottom: 4 }}>
                      <span style={{ background: TEAL_LIGHT, color: TEAL_DARK, fontSize: 11, fontWeight: 700, padding: "2px 8px", borderRadius: 20 }}>{k}</span>
                      <span>{v || "—"}</span>
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: 10 }}>
                  <div style={{ fontWeight: 600, marginBottom: 6 }}>Qısamüddətli məqsədlər</div>
                  {[["QMM 1.1 (2 həftə)", mq.qmm11, mq.qmm11o],["QMM 1.2 (1 ay)", mq.qmm12, mq.qmm12o],["QMM 2.1 (2 həftə)", mq.qmm21, mq.qmm21o],["QMM 2.2 (1 ay)", mq.qmm22, mq.qmm22o]].map(([k,v,o]) => (
                    <div key={k} style={{ marginBottom: 6, paddingBottom: 6, borderBottom: `1px solid ${TEAL_LIGHT}` }}>
                      <div style={{ fontWeight: 600, color: TEAL, fontSize: 11 }}>{k}</div>
                      <div>{v || "—"}</div>
                      <div style={{ color: "#888", fontSize: 11 }}>📏 {o || "—"}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div style={s.docSec}>
              <div style={s.docHead}>Səhifə 2 — Tədbirlər, Qiymətləndirmə və İmzalar</div>
              <div style={s.docBody}>
                <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 12, fontSize: 12, fontFamily: "'Calibri', sans-serif" }}>
                  <thead>
                    <tr style={{ background: TEAL_LIGHT }}>
                      <th style={{ padding: "7px 8px", textAlign: "left", color: TEAL_DARK }}>Məsul</th>
                      <th style={{ padding: "7px 8px", textAlign: "left", color: TEAL_DARK }}>Əsas tədbirlər</th>
                      <th style={{ padding: "7px 8px", textAlign: "left", color: TEAL_DARK }}>Tezlik</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[["Müəllim","Fərdi dəstək, vizual materiallar, əlavə vaxt, şifahi qiymətləndirmə","Həftədə 2-5 gün"],
                      ["Psixoloq","Oxu strategiyası seansları, motivasiya işi, komanda koordinasiyası","Həftədə 1 seans"],
                      ["Valideyn","Evdə oxu məşqi, müsbət dəstək mühiti, müəllimlə əlaqə","Hər gün"]].map(([a,b,c],i) => (
                      <tr key={a} style={{ background: i % 2 ? TEAL_LIGHT : "#fff" }}>
                        <td style={{ padding: "7px 8px", fontWeight: 600 }}>{a}</td>
                        <td style={{ padding: "7px 8px" }}>{b}</td>
                        <td style={{ padding: "7px 8px" }}>{c}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div style={{ background: TEAL_LIGHT, borderRadius: 8, padding: "8px 12px", marginBottom: 12, fontSize: 12 }}>
                  <strong>Qiymətləndirmə:</strong> Aylıq müəllim cədvəli + psixoloq hesabatı + valideyn geri bildirimi. Hər 3 aydan bir komanda yenidən qiymətləndirmə aparır.
                </div>
                <div style={{ fontWeight: 600, marginBottom: 8 }}>Rəsmi imzalar</div>
                <div style={s.sigGrid}>
                  {[["Müəllim", pr.muellim],["Psixoloq", pr.psixoloq],["Valideyn", pr.valideyn],["Rəhbərlik","—"]].map(([k,v]) => (
                    <div key={k} style={s.sigBox}>
                      <div style={s.sigName}>{k}</div>
                      <div style={{ fontSize: 12, color: "#555", marginBottom: 4 }}>{v || "—"}</div>
                      <div style={s.sigLine} />
                      <div style={{ fontSize: 10, color: "#aaa" }}>Tarix: _______</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div style={s.actions}>
              <button style={s.btnSec} onClick={() => setPage("monitor")}>← Geri</button>
              <button style={s.btnPri} onClick={() => window.print()}>🖨️ Çap et</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
