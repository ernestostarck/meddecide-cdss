# MedDecide DSS

Sistema de soporte a decisiones clínicas orientado a portafolio técnico, construido con Next.js App Router y rutas API serverless. Simula un flujo real de triaje, diagnóstico diferencial e identificación de interacciones farmacológicas.

## Importante

Este proyecto es demostrativo/educativo y NO sustituye criterio médico profesional, protocolos institucionales ni guías clínicas oficiales.

## Qué resuelve

- Panel de monitoreo clínico con cola de pacientes y priorización visual.
- Nueva evaluación clínica con ingreso de signos vitales, síntomas y medicación.
- Cálculo automático de triaje con una adaptación de Manchester Triage.
- Cálculo de puntajes rápidos qSOFA y CURB-65.
- Motor de diagnóstico diferencial basado en reglas ponderadas.
- Detección de interacciones fármaco-fármaco.
- Suite de calculadoras clínicas independientes: qSOFA, CURB-65 y CHA2DS2-VASc.

## Stack técnico

- Next.js 16 (App Router)
- React 19
- API Routes serverless en Next.js
- Lucide React para iconografía
- CSS global custom (design system propio)
- Base de conocimiento estática en archivo JavaScript

Dependencias instaladas en package.json:

- next 16.2.6
- react 19.2.4
- react-dom 19.2.4
- lucide-react 1.16.0
- chart.js 4.5.1
- react-chartjs-2 5.3.1

Nota: chart.js y react-chartjs-2 están instaladas pero el dashboard usa actualmente una visualización SVG manual para la distribución de triaje.

## Arquitectura funcional

El frontend envía datos clínicos a 3 endpoints en paralelo:

1. /api/triage
2. /api/diagnose
3. /api/interactions

Cada endpoint procesa reglas sobre una base de conocimiento local en data/clinical-db.js.

```mermaid
flowchart LR
	A[UI Next.js App Router] -->|POST JSON| B[/api/triage]
	A -->|POST JSON| C[/api/diagnose]
	A -->|POST JSON| D[/api/interactions]

	E[(Knowledge Base
	data/clinical-db.js)] --> B
	E --> C
	E --> D

	B --> F[Resultado de triaje
	+ qSOFA + CURB-65]
	C --> G[Diagnósticos diferenciales
	con confianza]
	D --> H[Alertas de interacción]

	F --> I[Vista de resultados]
	G --> I
	H --> I
```

## Estructura del proyecto

```text
app/
	api/
		triage/route.js
		diagnose/route.js
		interactions/route.js
	architecture/page.js
	calculators/page.js
	new-assessment/page.js
	layout.js
	page.js
	globals.css
components/
	Sidebar.js
data/
	clinical-db.js
```

## Endpoints API

### POST /api/triage

Calcula nivel de triaje y puntajes rápidos qSOFA/CURB-65.

Ejemplo de request:

```json
{
	"vitals": {
		"heartRate": "118",
		"systolicBp": "94",
		"diastolicBp": "56",
		"temperature": "38.4",
		"respRate": "24",
		"spo2": "90",
		"bun": 22
	},
	"symptoms": ["dyspnea", "chest_pain"],
	"demographics": { "name": "Paciente Demo", "age": "68", "gender": "M" }
}
```

Respuesta principal:

- success
- triageLevel
- triageDetails (name, color, maxWait, reason, description)
- scores.qsofa
- scores.curb65

### POST /api/diagnose

Calcula diagnóstico diferencial por coincidencia ponderada de síntomas.

Request:

```json
{
	"symptoms": ["fever", "tachypnea", "hypotension", "altered_mental_status"]
}
```

Respuesta principal:

- success
- diagnoses[] con:
	- id, name, riskLevel, triageCategory
	- confidence
	- matchedSymptoms, unmatchedSymptoms
	- recommendations, diagnosticTests

### POST /api/interactions

Detecta interacciones entre fármacos seleccionados.

Request:

```json
{
	"selectedDrugs": ["warfarin", "aspirin", "ibuprofen"]
}
```

Respuesta principal:

- success
- interactions[] con:
	- drugs, drugNames
	- severity (CONTRAINDICATED, MAJOR, MODERATE)
	- mechanism, risk

## Base de conocimiento clínica

Ubicación: data/clinical-db.js

Contenido principal:

- CONDITIONS: patologías con pesos diferenciales y recomendaciones
- SYMPTOMS: catálogo de síntomas
- DRUGS: catálogo farmacológico
- DRUG_INTERACTIONS: matriz de interacciones
- TRIAGE_LEVELS: niveles y tiempos máximos de atención

## Rutas de la interfaz

- /: Dashboard de monitoreo y cola clínica
- /new-assessment: Evaluación integral y reporte clínico
- /calculators: Calculadoras clínicas independientes
- /architecture: Explicación técnica del enfoque serverless

## Ejecución local

### Requisitos

- Node.js 20 o superior recomendado
- npm, yarn, pnpm o bun

### Instalación

```bash
npm install
```

### Desarrollo

```bash
npm run dev
```

Abrir en navegador:

- http://localhost:3000

### Lint

```bash
npm run lint
```

### Build producción

```bash
npm run build
npm run start
```

## Scripts

- npm run dev: servidor de desarrollo
- npm run build: compilación de producción
- npm run start: levantar build en producción
- npm run lint: análisis estático con ESLint

## Hallazgos del análisis del proyecto

- Arquitectura consistente con enfoque serverless y separación clara UI/API/datos.
- El flujo en nueva evaluación dispara correctamente las 3 APIs en paralelo para una UX rápida.
- Existe una base de reglas clínicas extensa y razonablemente estructurada para demo técnica.
- El archivo app/page.module.css parece residual de la plantilla inicial y no participa del layout principal.
- El valor BUN participa en CURB-65 dentro de /api/triage, pero el formulario de UI actual no expone ese campo explícitamente (queda opcional y puede llegar por payload manual).
- El lint actual reporta 2 errores react/no-unescaped-entities en app/new-assessment/page.js (texto con comillas dobles sin escapar).

## Próximas mejoras sugeridas

- Persistencia real (PostgreSQL, Firestore o Supabase) para casos clínicos y auditoría.
- Autenticación y control de acceso por roles.
- Trazabilidad clínica (logs estructurados + historial de decisiones).
- Validación de payload con esquemas (por ejemplo Zod).
- Tests unitarios/integración para reglas de triaje y diagnóstico diferencial.
- Internacionalización completa de labels ES/EN.

## Licencia

No definida actualmente en el repositorio.
