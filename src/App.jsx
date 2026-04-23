import React, { useState } from 'react';

// --- Componentes de Iconos (SVG internos para evitar conflictos) ---
const IconShield = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
);
const IconAlert = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
);
const IconLaw = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 7V3M7 8v8M17 8v8M3 21h18M12 21V11M7 16h10"/></svg>
);
const IconFileText = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
);
const IconServer = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"/><rect x="2" y="14" width="20" height="8" rx="2" ry="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>
);
const IconLock = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
);
const IconActivity = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
);

export default function App() {
  const [activeTab, setActiveTab] = useState('caso');

  const handleExportPDF = () => {
    window.print();
  };

  const styles = {
    container: {
      fontFamily: '"Inter", "Segoe UI", Roboto, sans-serif',
      backgroundColor: '#0f172a',
      color: '#f8fafc',
      minHeight: '100vh',
      padding: '40px 20px',
    },
    card: {
      maxWidth: '1000px',
      margin: '0 auto',
      backgroundColor: '#1e293b',
      borderRadius: '20px',
      boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
      overflow: 'hidden',
      border: '1px solid #334155',
    },
    header: {
      padding: '50px 40px',
      background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
      borderBottom: '1px solid #334155',
      textAlign: 'center',
    },
    title: {
      fontSize: '2.8rem',
      fontWeight: '800',
      marginBottom: '10px',
      color: '#38bdf8',
      letterSpacing: '-0.025em',
    },
    subtitle: {
      color: '#94a3b8',
      fontSize: '1.2rem',
      maxWidth: '700px',
      margin: '0 auto',
    },
    nav: {
      display: 'flex',
      backgroundColor: '#0f172a',
      padding: '10px 20px',
      gap: '10px',
      overflowX: 'auto',
    },
    navButton: (active) => ({
      padding: '12px 24px',
      backgroundColor: active ? '#38bdf8' : 'transparent',
      color: active ? '#0f172a' : '#94a3b8',
      border: 'none',
      borderRadius: '12px',
      cursor: 'pointer',
      fontWeight: '700',
      transition: 'all 0.2s ease',
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      whiteSpace: 'nowrap',
    }),
    content: {
      padding: '40px',
      lineHeight: '1.8',
    },
    sectionTitle: {
      fontSize: '1.8rem',
      color: '#38bdf8',
      marginBottom: '24px',
      display: 'flex',
      alignItems: 'center',
      gap: '14px',
      borderBottom: '1px solid #334155',
      paddingBottom: '10px',
    },
    paragraph: {
      marginBottom: '20px',
      color: '#cbd5e1',
      fontSize: '1.1rem',
    },
    lawCard: {
      backgroundColor: 'rgba(15, 23, 42, 0.5)',
      padding: '24px',
      borderRadius: '16px',
      borderLeft: '5px solid #38bdf8',
      marginBottom: '20px',
      transition: 'transform 0.2s',
    },
    lawTitle: {
      fontWeight: '800',
      color: '#f8fafc',
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      marginBottom: '12px',
      fontSize: '1.2rem',
    },
    badge: {
      display: 'inline-block',
      padding: '4px 12px',
      borderRadius: '9999px',
      fontSize: '0.75rem',
      fontWeight: '700',
      textTransform: 'uppercase',
      marginBottom: '8px',
      backgroundColor: '#334155',
      color: '#38bdf8',
    },
    footer: {
      padding: '30px 40px',
      textAlign: 'right',
      backgroundColor: '#1e293b',
      borderTop: '1px solid #334155',
    },
    exportBtn: {
      backgroundColor: '#10b981',
      color: 'white',
      padding: '14px 28px',
      borderRadius: '12px',
      border: 'none',
      cursor: 'pointer',
      fontWeight: '700',
      display: 'inline-flex',
      alignItems: 'center',
      gap: '12px',
      boxShadow: '0 10px 15px -3px rgba(16, 185, 129, 0.3)',
      transition: 'all 0.2s',
    },
    printStyle: `
      @media print {
        body { background: white !important; color: black !important; }
        .no-print { display: none !important; }
        #report-content { box-shadow: none !important; border: none !important; width: 100% !important; max-width: 100% !important; margin: 0 !important; }
        h1, h2, h3 { color: black !important; border-bottom: 1px solid #ccc !important; }
        p, span, li { color: #222 !important; }
        .printable-area { background: white !important; }
        .law-card { border: 1px solid #eee !important; background: #fafafa !important; page-break-inside: avoid; }
      }
    `
  };

  return (
    <div style={styles.container}>
      <style>{styles.printStyle}</style>
      
      <div id="report-content" style={styles.card} className="printable-area">
        <header style={styles.header}>
          <h1 style={styles.title}>Ciberataque UTFSM 2024</h1>
          <p style={styles.subtitle}>
            Análisis de la filtración de RansomHub y el nuevo escenario normativo de la ANCI en Chile.
          </p>
        </header>

        <nav style={styles.nav} className="no-print">
          <button 
            style={styles.navButton(activeTab === 'caso')} 
            onClick={() => setActiveTab('caso')}
          >
            <IconAlert /> Detalles del Incidente
          </button>
          <button 
            style={styles.navButton(activeTab === 'leyes')} 
            onClick={() => setActiveTab('leyes')}
          >
            <IconLaw /> Marco Jurídico
          </button>
          <button 
            style={styles.navButton(activeTab === 'analisis')} 
            onClick={() => setActiveTab('analisis')}
          >
            <IconActivity /> Análisis Técnico
          </button>
          <button 
            style={styles.navButton(activeTab === 'normativa')} 
            onClick={() => setActiveTab('normativa')}
          >
            <IconShield /> Nueva Ley 2024
          </button>
        </nav>

        <main style={styles.content}>
          {activeTab === 'caso' && (
            <section>
              <h2 style={styles.sectionTitle}><IconServer /> Resumen del Suceso</h2>
              <p style={styles.paragraph}>
                En octubre de 2024, la Universidad Técnica Federico Santa María (UTFSM) confirmó una brecha de seguridad crítica. El grupo de cibercrimen organizado <strong>RansomHub</strong> exfiltró aproximadamente <strong>46.1 GB</strong> de datos confidenciales.
              </p>
              <div style={styles.lawCard}>
                <strong>Datos Comprometidos:</strong>
                <ul style={{ color: '#cbd5e1', marginTop: '10px' }}>
                  <li>Registros financieros y bancarios de la institución.</li>
                  <li>Información personal (RUT, domicilios, correos) de estudiantes y egresados.</li>
                  <li>Documentación interna de proyectos de investigación y convenios.</li>
                  <li>Credenciales de acceso a sistemas académicos centrales.</li>
                </ul>
              </div>
              <p style={styles.paragraph}>
                El ataque se ejecutó bajo la modalidad de <strong>Doble Extorsión</strong>: primero el cifrado de activos para detener la operación y, simultáneamente, la amenaza de publicación de datos privados si no se pagaba un rescate de 4.4 millones de dólares.
              </p>
            </section>
          )}

          {activeTab === 'leyes' && (
            <section>
              <h2 style={styles.sectionTitle}><IconLaw /> Legislación Chilena Aplicada</h2>
              
              <div style={styles.lawCard}>
                <div style={styles.badge}>Histórica</div>
                <span style={styles.lawTitle}><IconLock /> Ley 19.223 (1993)</span>
                <p style={styles.paragraph}>
                  Considerada la "prehistoria" legal. Tipificaba el sabotaje y el espionaje informático. En el caso USM, esta ley es <strong>insuficiente</strong> porque no contempla el tratamiento de datos masivos ni las infraestructuras críticas modernas.
                </p>
              </div>

              <div style={styles.lawCard}>
                <div style={styles.badge}>Vigente</div>
                <span style={styles.lawTitle}><IconShield /> Ley 21.459 (2022)</span>
                <p style={styles.paragraph}>
                  Actualiza los delitos informáticos al estándar del Convenio de Budapest. En este caso, se invocan delitos de <strong>Acceso Ilícito</strong>, <strong>Intercepción Ilícita</strong> y <strong>Receptación de datos</strong>. Es la herramienta principal del Ministerio Público para la persecución penal actual.
                </p>
              </div>

              <div style={styles.lawCard}>
                <div style={styles.badge}>Protección</div>
                <span style={styles.lawTitle}><IconFileText /> Ley 19.628</span>
                <p style={styles.paragraph}>
                  Sobre Protección de la Vida Privada. La UTFSM, como responsable de datos, tiene la obligación legal de resguardar la confidencialidad. La filtración de RUTs expone a la universidad a demandas civiles por daños morales y perjuicios derivados de la falta de custodia.
                </p>
              </div>
            </section>
          )}

          {activeTab === 'analisis' && (
            <section>
              <h2 style={styles.sectionTitle}><IconActivity /> Hallazgos Forenses</h2>
              <p style={styles.paragraph}>
                El análisis preliminar sugiere que el vector de entrada fue el compromiso de una <strong>cuenta administrativa con privilegios elevados</strong> que no contaba con Autenticación de Doble Factor (MFA) activa.
              </p>
              <p style={styles.paragraph}>
                <strong>Movimiento Lateral:</strong> Una vez dentro, los atacantes utilizaron herramientas de escaneo para identificar servidores de bases de datos SQL y repositorios de archivos compartidos, extrayendo la información antes de activar el payload de cifrado.
              </p>
              <div style={styles.lawCard}>
                <strong>Impacto Operacional:</strong>
                <p style={{ margin: 0, fontSize: '0.95rem' }}>
                  Suspensión temporal de servicios académicos en línea, retraso en procesos de pago y una crisis de confianza que obligó a la actualización forzosa de credenciales para toda la comunidad universitaria.
                </p>
              </div>
            </section>
          )}

          {activeTab === 'normativa' && (
            <section>
              <h2 style={styles.sectionTitle}><IconShield /> Ley Marco 21.663 (2024)</h2>
              <p style={styles.paragraph}>
                Este ataque ocurrió en un año clave: la promulgación de la <strong>Ley Marco de Ciberseguridad</strong> en Chile. Esta ley cambia las reglas del juego para instituciones como las universidades.
              </p>
              <div style={styles.lawCard}>
                <span style={styles.lawTitle}>Puntos Clave de la Nueva Era:</span>
                <ul style={{ color: '#cbd5e1', marginTop: '10px' }}>
                  <li><strong>Instituciones de Importancia Vital:</strong> Las universidades que manejan grandes volúmenes de datos ciudadanos ahora entran en esta categoría.</li>
                  <li><strong>Deber de Reporte:</strong> Existe la obligación legal de reportar incidentes críticos en un plazo máximo de <strong>3 horas</strong>.</li>
                  <li><strong>ANCI:</strong> Se crea la Agencia Nacional de Ciberseguridad con facultades de fiscalización y multas de hasta 40.000 UTM.</li>
                  <li><strong>Estándares Mínimos:</strong> Exige la implementación de protocolos técnicos obligatorios bajo pena de sanción administrativa.</li>
                </ul>
              </div>
            </section>
          )}
        </main>

        <footer style={styles.footer} className="no-print">

        </footer>
      </div>
    </div>
  );
}