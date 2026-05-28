'use client';

import { Cpu, Server, Database, ShieldAlert, ArrowRight, Layers, FileCode } from 'lucide-react';

export default function ArchitectureExplainer() {
  return (
    <div className="animate-fade-in" style={{ maxWidth: '1000px', margin: '0 auto' }}>
      
      {/* Title */}
      <div className="header-container">
        <div>
          <h2 className="page-title font-display">Arquitectura Serverless del Sistema</h2>
          <p className="page-subtitle">Explicación técnica y flujo de datos de MedDecide para fines de portafolio.</p>
        </div>
      </div>

      {/* SVG Interactive Architecture Flow Diagram */}
      <div className="card-glass" style={{ marginBottom: '32px', textAlign: 'center', padding: '32px' }}>
        <h3 className="card-title" style={{ justifyContent: 'center', marginBottom: '24px' }}>
          <Layers size={18} style={{ color: 'var(--color-primary)' }} />
          Diagrama de Flujo de Datos
        </h3>

        {/* Custom SVG Architecture Block Diagram */}
        <div style={{ overflowX: 'auto', padding: '10px 0' }}>
          <svg width="780" height="200" viewBox="0 0 780 200" style={{ minWidth: '780px', margin: '0 auto' }}>
            
            {/* Frontend Block */}
            <rect x="10" y="50" width="180" height="100" rx="8" fill="var(--bg-sidebar)" stroke="var(--border-medium)" strokeWidth="1" />
            <text x="100" y="85" textAnchor="middle" fill="white" fontWeight="600" fontSize="14" fontFamily="sans-serif">Frontend (SPA)</text>
            <text x="100" y="110" textAnchor="middle" fill="var(--color-primary-light)" fontWeight="500" fontSize="12" fontFamily="sans-serif">React / Next.js</text>
            <text x="100" y="130" textAnchor="middle" fill="var(--color-text-dim)" fontSize="11" fontFamily="sans-serif">Interacciones de Vistas</text>
            
            {/* Arrow 1 */}
            <line x1="190" y1="100" x2="270" y2="100" stroke="var(--color-primary)" strokeWidth="2" strokeDasharray="5,5" />
            <polygon points="270,96 278,100 270,104" fill="var(--color-primary)" />
            <text x="230" y="90" textAnchor="middle" fill="var(--color-text-dim)" fontSize="10" fontFamily="sans-serif">POST JSON</text>

            {/* Serverless Functions Block */}
            <rect x="280" y="30" width="220" height="140" rx="8" fill="rgba(6, 182, 212, 0.05)" stroke="var(--color-primary)" strokeWidth="1.5" />
            <text x="390" y="60" textAnchor="middle" fill="white" fontWeight="600" fontSize="14" fontFamily="sans-serif">Serverless API Routes</text>
            <text x="390" y="85" textAnchor="middle" fill="var(--color-primary-light)" fontSize="12" fontFamily="sans-serif">Vercel Serverless Functions</text>
            <text x="390" y="115" textAnchor="middle" fill="var(--color-text-muted)" fontSize="11" fontFamily="sans-serif">/api/triage | /api/diagnose</text>
            <text x="390" y="135" textAnchor="middle" fill="var(--color-text-muted)" fontSize="11" fontFamily="sans-serif">/api/interactions</text>

            {/* Arrow 2 */}
            <line x1="500" y1="100" x2="570" y2="100" stroke="var(--color-secondary)" strokeWidth="2" />
            <polygon points="570,96 578,100 570,104" fill="var(--color-secondary)" />
            <text x="535" y="90" textAnchor="middle" fill="var(--color-text-dim)" fontSize="10" fontFamily="sans-serif">Carga Interna</text>

            {/* Database Block */}
            <rect x="580" y="50" width="180" height="100" rx="8" fill="var(--bg-sidebar)" stroke="var(--border-medium)" strokeWidth="1" />
            <text x="670" y="85" textAnchor="middle" fill="white" fontWeight="600" fontSize="14" fontFamily="sans-serif">Base de Datos</text>
            <text x="670" y="110" textAnchor="middle" fill="var(--color-secondary)" fontWeight="500" fontSize="12" fontFamily="sans-serif">JSON Estático</text>
            <text x="670" y="130" textAnchor="middle" fill="var(--color-text-dim)" fontSize="11" fontFamily="sans-serif">Reglas Clínicas / Fármacos</text>

          </svg>
        </div>
      </div>

      {/* Narrative Section */}
      <div className="grid-2" style={{ marginBottom: '32px' }}>
        
        {/* Core Pillars */}
        <div className="card-glass">
          <h3 className="card-title">
            <Cpu size={18} style={{ color: 'var(--color-primary)' }} />
            Filosofía Serverless
          </h3>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '16px', listStyle: 'none', fontSize: '13px', lineHeight: '1.6', color: 'var(--color-text-muted)', marginTop: '8px' }}>
            <li>
              <strong style={{ color: 'white' }}>Escalabilidad Infinita:</strong> Cada endpoint en `/app/api/` se compila de forma independiente en una microfunción serverless (AWS Lambda / Vercel Functions). Se ejecutan de manera aislada respondiendo a picos de demanda instantáneos.
            </li>
            <li>
              <strong style={{ color: 'white' }}>Costo Cero en Inactividad:</strong> Al no requerir un servidor dedicado encendido 24/7, la infraestructura tiene un costo operativo de cero dólares cuando el portafolio no está recibiendo visitas.
            </li>
            <li>
              <strong style={{ color: 'white' }}>Latencia Mínima en Borde:</strong> El código está optimizado para cargarse rápidamente, mitigando los arranques en frío (cold starts) gracias al uso de dependencias ligeras y almacenamiento de datos embebido en el build.
            </li>
          </ul>
        </div>

        {/* API Design Specs */}
        <div className="card-glass">
          <h3 className="card-title">
            <Server size={18} style={{ color: 'var(--color-secondary)' }} />
            Diseño de Endpoints API
          </h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginTop: '8px' }}>
            <div style={{ borderBottom: '1px solid var(--border-light)', paddingBottom: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                <span style={{ fontSize: '10px', backgroundColor: 'var(--color-primary-glow)', color: 'var(--color-primary-light)', padding: '2px 6px', borderRadius: '4px', fontWeight: '700' }}>POST</span>
                <strong style={{ fontSize: '13px', color: 'white' }}>/api/triage</strong>
              </div>
              <p style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>
                Recibe un payload de constantes vitales y ejecuta una matriz de Manchester Triage para clasificar la urgencia.
              </p>
            </div>

            <div style={{ borderBottom: '1px solid var(--border-light)', paddingBottom: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                <span style={{ fontSize: '10px', backgroundColor: 'var(--color-primary-glow)', color: 'var(--color-primary-light)', padding: '2px 6px', borderRadius: '4px', fontWeight: '700' }}>POST</span>
                <strong style={{ fontSize: '13px', color: 'white' }}>/api/diagnose</strong>
              </div>
              <p style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>
                Recibe síntomas y los procesa con un motor ponderado contra el catálogo clínico para proponer diferenciales.
              </p>
            </div>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                <span style={{ fontSize: '10px', backgroundColor: 'var(--color-primary-glow)', color: 'var(--color-primary-light)', padding: '2px 6px', borderRadius: '4px', fontWeight: '700' }}>POST</span>
                <strong style={{ fontSize: '13px', color: 'white' }}>/api/interactions</strong>
              </div>
              <p style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>
                Cruza combinaciones de medicamentos e identifica advertencias críticas o contraindicaciones clínicas severas.
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* Portability / Deployment Note */}
      <div 
        className="card-glass" 
        style={{ 
          background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(6, 182, 212, 0.05) 100%)',
          borderColor: 'rgba(99, 102, 241, 0.2)',
          display: 'flex',
          gap: '20px',
          alignItems: 'center'
        }}
      >
        <div style={{ backgroundColor: 'rgba(99, 102, 241, 0.15)', padding: '16px', borderRadius: '50%', color: 'var(--color-secondary)' }}>
          <Database size={28} />
        </div>
        <div>
          <h4 style={{ fontSize: '15px', fontWeight: '600', marginBottom: '6px', color: 'white' }}>
            Despliegue y Portabilidad de Datos
          </h4>
          <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', lineHeight: '1.6' }}>
            Para garantizar que cualquier persona pueda clonar y ejecutar el portafolio localmente de forma inmediata (sin necesidad de configurar tokens de bases de datos en la nube), el sistema utiliza una base de datos estática en formato JSON ubicada en <code style={{ color: 'var(--color-primary-light)' }}>/data/clinical-db.js</code>. No obstante, las llamadas se estructuran de forma asíncrona mediante peticiones HTTP REST, por lo que la migración a una base de datos serverless como Firebase Firestore o Supabase es 100% directa simplemente cambiando el archivo de consulta de datos dentro de los endpoints.
          </p>
        </div>
      </div>

    </div>
  );
}
