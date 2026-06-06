import { useState } from "react";

const ITEMS = {
  "🛒 Mercearia": [
    { id: "m1", name: "Cuscuz", qty: "10 pacotes" },
    { id: "m2", name: "Extrato de tomate", qty: "5 un" },
    { id: "m3", name: "Café Maratá", qty: "8 pacotes" },
    { id: "m4", name: "Arroz Parborizado", qty: "7 pacotes" },
    { id: "m5", name: "Biscoito Cream Caker", qty: "2 un" },
    { id: "m6", name: "Feijão", qty: "5 pacotes" },
    { id: "m7", name: "Açúcar", qty: "7 pacotes (2 mascavo)" },
    { id: "m8", name: "Leite em pó", qty: "5 un" },
    { id: "m9", name: "Miojo", qty: "4 un" },
    { id: "m10", name: "Sardinha", qty: "4 un" },
    { id: "m11", name: "Manteiga", qty: "4 un" },
    { id: "m12", name: "Milho", qty: "2 un" },
    { id: "m13", name: "Espaguete", qty: "2 pacotes" },
    { id: "m14", name: "Atum", qty: "3 un" },
    { id: "m15", name: "Coloral", qty: "3 un" },
    { id: "m16", name: "Ketchup", qty: "2 un" },
    { id: "m17", name: "Maionese", qty: "2 un" },
    { id: "m18", name: "Creme de leite", qty: "2 un" },
    { id: "m19", name: "Fominha", qty: "2 un" },
    { id: "m20", name: "Sal", qty: "2 un" },
    { id: "m21", name: "Tempero de alho", qty: "1 un" },
    { id: "m22", name: "Azeite", qty: "1 un" },
    { id: "m23", name: "Qualy", qty: "1 un" },
    { id: "m24", name: "Farinha de trigo", qty: "1 un" },
    { id: "m25", name: "Bolo", qty: "1 un" },
  ],
  "🥩 Carnes e Frios": [
    { id: "c1", name: "Frango", qty: "5 un" },
    { id: "c2", name: "Queijo", qty: "1 un" },
    { id: "c3", name: "Charque", qty: "1 un" },
    { id: "c4", name: "Calabresa", qty: "2 un" },
  ],
  "🥤 Bebidas": [
    { id: "b1", name: "Coca-Cola", qty: "2 un" },
  ],
  "🧹 Limpeza": [
    { id: "l1", name: "Refil Bom Ar", qty: "2 un" },
    { id: "l2", name: "Sabão 5L", qty: "2 un" },
    { id: "l3", name: "Amaciante", qty: "2 un" },
    { id: "l4", name: "Kiboa", qty: "1 un" },
    { id: "l5", name: "Baygon", qty: "1 un" },
    { id: "l6", name: "SBP", qty: "1 un" },
    { id: "l7", name: "Multiuso", qty: "1 un" },
    { id: "l8", name: "Detergente", qty: "1 un" },
    { id: "l9", name: "Desinfetante", qty: "1 un" },
    { id: "l10", name: "Esponja", qty: "1 un" },
    { id: "l11", name: "Sabão em pó", qty: "2 un" },
  ],
  "🪥 Higiene Pessoal": [
    { id: "h1", name: "Desodorante", qty: "4 un" },
    { id: "h2", name: "Escova dental", qty: "2 un" },
    { id: "h3", name: "Absorvente", qty: "2 un" },
    { id: "h4", name: "Barbeador", qty: "3 un" },
    { id: "h5", name: "Enxaguante", qty: "1 un" },
    { id: "h6", name: "Papel higiênico", qty: "1 un" },
    { id: "h7", name: "Condicionador", qty: "1 un" },
    { id: "h8", name: "Shampoo", qty: "1 un" },
  ],
};

const C = {
  bg: "#121010",
  card: "#1c1714",
  border: "#2a2018",
  orange: "#f97316",
  orangeDim: "#c2500f",
  orangeGlow: "#f9731622",
  orangeFaint: "#f9731611",
  text: "#f5ede8",
  muted: "#7a6860",
  doneBg: "#1a1208",
  doneBorder: "#3d2800",
};

const ALL_IDS = Object.values(ITEMS).flat().map(i => i.id);
const TOTAL = ALL_IDS.length;

export default function App() {
  const [checked, setChecked] = useState({});
  const [collapsed, setCollapsed] = useState({});

  const toggle = (id) => setChecked(prev => ({ ...prev, [id]: !prev[id] }));
  const toggleSection = (sec) => setCollapsed(prev => ({ ...prev, [sec]: !prev[sec] }));

  const doneCount = ALL_IDS.filter(id => checked[id]).length;
  const progress = Math.round((doneCount / TOTAL) * 100);
  const resetAll = () => setChecked({});

  return (
    <div style={{
      minHeight: "100vh",
      background: C.bg,
      fontFamily: "'Nunito', 'Segoe UI', sans-serif",
      color: C.text,
      maxWidth: 430,
      margin: "0 auto",
      paddingBottom: 120,
    }}>

      {/* ── HEADER ── */}
      <div style={{
        position: "sticky", top: 0, zIndex: 50,
        background: C.bg,
        borderBottom: `1px solid ${C.border}`,
        padding: "18px 20px 14px",
      }}>

        {/* Top row */}
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
          <div>
            <div style={{
              fontSize: 10, fontWeight: 800, letterSpacing: 4,
              color: C.orange, textTransform: "uppercase", marginBottom: 3,
            }}>
              Lista do Mês
            </div>
            <div style={{ fontSize: 26, fontWeight: 900, lineHeight: 1, color: C.text }}>
              🛍️ Compras
            </div>
          </div>

          <button
            onClick={resetAll}
            style={{
              marginTop: 4,
              background: "transparent",
              border: `1px solid ${C.border}`,
              color: C.muted,
              borderRadius: 10,
              padding: "7px 14px",
              fontSize: 12,
              fontWeight: 700,
              cursor: "pointer",
              fontFamily: "inherit",
              letterSpacing: 0.5,
            }}
          >
            Resetar
          </button>
        </div>

        {/* Progress bar + stats */}
        <div style={{ marginTop: 16 }}>
          <div style={{
            display: "flex", justifyContent: "space-between",
            fontSize: 12, marginBottom: 7,
          }}>
            <span style={{ color: C.muted }}>{doneCount} de {TOTAL} itens</span>
            <span style={{ color: C.orange, fontWeight: 800 }}>{progress}%</span>
          </div>

          {/* Track */}
          <div style={{
            background: C.border, borderRadius: 99, height: 8,
            overflow: "hidden", position: "relative",
          }}>
            <div style={{
              position: "absolute", inset: 0,
              width: `${progress}%`,
              background: `linear-gradient(90deg, ${C.orangeDim}, ${C.orange})`,
              borderRadius: 99,
              boxShadow: progress > 5 ? `0 0 10px ${C.orange}88` : "none",
              transition: "width 0.4s cubic-bezier(.4,0,.2,1)",
            }} />
          </div>

          {/* Segment dots */}
          <div style={{
            display: "flex", justifyContent: "space-between",
            marginTop: 5, paddingX: 2,
          }}>
            {Object.entries(ITEMS).map(([sec, items]) => {
              const done = items.filter(i => checked[i.id]).length;
              const pct = Math.round((done / items.length) * 100);
              const emoji = sec.split(" ")[0];
              return (
                <div key={sec} style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 14 }}>{emoji}</div>
                  <div style={{
                    fontSize: 9, fontWeight: 700, marginTop: 1,
                    color: pct === 100 ? C.orange : C.muted,
                  }}>
                    {pct}%
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── SECTIONS ── */}
      <div style={{ padding: "14px 14px 0" }}>
        {Object.entries(ITEMS).map(([section, items]) => {
          const sectionDone = items.filter(i => checked[i.id]).length;
          const allDone = sectionDone === items.length;
          const isOpen = !collapsed[section];
          const emoji = section.split(" ")[0];
          const label = section.slice(section.indexOf(" ") + 1);

          return (
            <div key={section} style={{ marginBottom: 10 }}>

              {/* Section header button */}
              <button
                onClick={() => toggleSection(section)}
                style={{
                  width: "100%",
                  background: allDone ? C.doneBg : C.card,
                  border: `1.5px solid ${allDone ? C.doneBorder : C.border}`,
                  borderRadius: isOpen ? "14px 14px 0 0" : 14,
                  padding: "13px 16px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  cursor: "pointer",
                  color: C.text,
                  fontFamily: "inherit",
                  transition: "background 0.2s, border-color 0.2s",
                  boxShadow: allDone ? `inset 0 0 0 1px ${C.orange}22` : "none",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: 10,
                    background: allDone ? C.orangeGlow : "#1f1a17",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 18, flexShrink: 0,
                    border: `1px solid ${allDone ? C.orange + "44" : C.border}`,
                  }}>
                    {emoji}
                  </div>
                  <div style={{ textAlign: "left" }}>
                    <div style={{
                      fontSize: 14, fontWeight: 800,
                      color: allDone ? C.orange : C.text,
                    }}>
                      {label}
                    </div>
                    <div style={{ fontSize: 11, color: C.muted, marginTop: 1 }}>
                      {sectionDone} de {items.length} itens
                    </div>
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  {allDone && (
                    <span style={{
                      fontSize: 10, fontWeight: 800,
                      color: C.orange,
                      background: C.orangeGlow,
                      border: `1px solid ${C.orange}44`,
                      borderRadius: 99, padding: "3px 9px",
                      letterSpacing: 0.5,
                    }}>
                      ✓ OK
                    </span>
                  )}
                  <div style={{
                    width: 26, height: 26, borderRadius: 8,
                    background: "#1f1a17", border: `1px solid ${C.border}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: C.muted, fontSize: 11,
                    transition: "transform 0.2s",
                    transform: isOpen ? "rotate(90deg)" : "rotate(0deg)",
                  }}>
                    ▶
                  </div>
                </div>
              </button>

              {/* Items list */}
              {isOpen && (
                <div style={{
                  background: "#161210",
                  border: `1.5px solid ${C.border}`,
                  borderTop: "none",
                  borderRadius: "0 0 14px 14px",
                  overflow: "hidden",
                }}>
                  {items.map((item, idx) => {
                    const done = !!checked[item.id];
                    return (
                      <div
                        key={item.id}
                        onClick={() => toggle(item.id)}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 14,
                          padding: "14px 16px",
                          borderBottom: idx < items.length - 1
                            ? `1px solid ${C.border}`
                            : "none",
                          cursor: "pointer",
                          background: done ? C.doneBg : "transparent",
                          transition: "background 0.15s",
                          userSelect: "none",
                          WebkitTapHighlightColor: "transparent",
                        }}
                      >
                        {/* Checkbox */}
                        <div style={{
                          width: 24, height: 24,
                          borderRadius: 7, flexShrink: 0,
                          border: done ? "none" : `2px solid ${C.border}`,
                          background: done
                            ? `linear-gradient(135deg, ${C.orangeDim}, ${C.orange})`
                            : "transparent",
                          display: "flex", alignItems: "center", justifyContent: "center",
                          boxShadow: done ? `0 0 8px ${C.orange}66` : "none",
                          transition: "all 0.15s",
                        }}>
                          {done && (
                            <svg width="13" height="10" viewBox="0 0 13 10" fill="none">
                              <path d="M1.5 5l3.5 3.5L11.5 1" stroke="#1a0800" strokeWidth="2.3"
                                strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          )}
                        </div>

                        {/* Text */}
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{
                            fontSize: 15, fontWeight: 700,
                            color: done ? C.orange : C.text,
                            textDecoration: done ? "line-through" : "none",
                            opacity: done ? 0.6 : 1,
                            transition: "all 0.15s",
                            whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                          }}>
                            {item.name}
                          </div>
                          <div style={{
                            fontSize: 12, fontWeight: 600,
                            color: done ? C.doneBorder : C.muted,
                            marginTop: 1,
                          }}>
                            {item.qty}
                          </div>
                        </div>

                        {/* Right indicator */}
                        {done && (
                          <div style={{
                            width: 8, height: 8, borderRadius: "50%",
                            background: C.orange,
                            boxShadow: `0 0 6px ${C.orange}`,
                            flexShrink: 0,
                          }} />
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* ── DONE TOAST ── */}
      {doneCount === TOTAL && (
        <div style={{
          position: "fixed", bottom: 28, left: "50%",
          transform: "translateX(-50%)",
          background: `linear-gradient(135deg, ${C.orangeDim}, ${C.orange})`,
          color: "#1a0800", fontWeight: 900, fontSize: 15,
          borderRadius: 99, padding: "14px 32px",
          boxShadow: `0 8px 40px ${C.orange}66`,
          whiteSpace: "nowrap",
          letterSpacing: 0.5,
        }}>
          🎉 Lista completa!
        </div>
      )}
    </div>
  );
}
