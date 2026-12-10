import React, { useState, useEffect, useRef } from 'react';
import {
  Cpu, Sparkles, Gamepad2, Layers, Eye, Sun, Shield, Terminal,
  Copy, Check, Send, Save, FolderOpen, Trash2, BookOpen, Settings,
  Sliders, Box, Crosshair, Ghost, Car, Compass, Wrench, ChevronRight,
  Zap, Volume2, Map, Code2, Key, X, AlertCircle, RefreshCw
} from 'lucide-react';

const GENRES = [
  { id: 'tactical-shooter', name: 'Shooter Táctico', icon: Crosshair, desc: 'Balística realista, cobertura dinámica y escuadrones IA' },
  { id: 'open-world', name: 'Mundo Abierto', icon: Compass, desc: 'Exploración sin cargas, clima dinámico y ecosistemas vivos' },
  { id: 'psychological-horror', name: 'Terror Psicológico', icon: Ghost, desc: 'Iluminación volumétrica, audio binaural y tensión constante' },
  { id: 'realistic-sim', name: 'Simulador Realista', icon: Wrench, desc: 'Física de cuerpos rígidos, telemetría y sistemas profundos' },
  { id: 'racing-sim', name: 'Carreras Arcade/Sim', icon: Car, desc: 'Física de suspensión, trazado de rayos y deformación' },
  { id: 'hardcore-survival', name: 'Survival Hardcore', icon: Shield, desc: 'Gestión biológica, construcción modular y mundo hostil' },
];

const ENGINES = [
  { id: 'r3f-drei', name: 'React Three Fiber + Drei', desc: 'Ecosistema declarativo óptimo para Lovable' },
  { id: 'three-vanilla', name: 'Three.js Puro (WebGL2)', desc: 'Control total del loop de renderizado y shaders' },
  { id: 'r3f-rapier', name: 'R3F + Rapier Physics', desc: 'Simulación física WASM de alto rendimiento' },
];

const CAMERAS = [
  'Primera Persona (FPS Immersive)',
  'Tercera Persona (Over-the-Shoulder)',
  'Isométrica Táctica 3D',
  'Cámara Dinámica Cinematográfica',
];

const LIGHTING = [
  'Fotorrealista PBR + HDRI + Sombras Suaves',
  'Cyberpunk Neón + Niebla Volumétrica + Bloom',
  'Nocturno Linterna + Raycast Shadows',
  'Atardecer Dorado + God Rays + SSAO',
];

const MODULES = [
  { id: 'physics', label: 'Física Rapier / Colisiones' },
  { id: 'postfx', label: 'Post-Procesado (Bloom, SSAO, Vignette)' },
  { id: 'ai-npc', label: 'IA Enemiga (Patrulla / Persecución)' },
  { id: 'particles', label: 'Sistema de Partículas GPU' },
  { id: 'spatial-audio', label: 'Audio Espacial 3D WebAudio' },
  { id: 'hud-diegetic', label: 'HUD Diegético / Minimalista' },
  { id: 'day-night', label: 'Ciclo Día/Noche Dinámico' },
  { id: 'procedural', label: 'Generación Procedural de Terreno' },
];

const AAA_TEMPLATES = [
  {
    id: 'tpl-1',
    title: 'PROTOCOLO EREBUS',
    genre: 'Terror Psicológico',
    pitch: 'Infiltración en una estación de investigación submarina abandonada donde la presión del océano y una entidad acústica reaccionan al micrófono y pasos del jugador.',
    mechanics: [
      'Sistema de sigilo basado en decibelios y propagación de sonido en pasillos metálicos',
      'Linterna táctil con batería degradable y dispersión volumétrica en polvo flotante',
      'Interacción física con válvulas, puertas estancas y terminales analógicos 3D'
    ],
    artDirection: 'Estética industrial soviética húmeda, materiales PBR con rugosidad variable (óxido, condensación), iluminación fría de emergencia (4200K) contrastada con bengalas rojas.',
    levelDesign: 'Arquitectura circular interconectada con esclusas de descompresión, tuberías que estallan dinámicamente y atajos bloqueados desde el interior.',
    audioDesign: 'Reverberación metálica convolucionada, crujidos estructurales del casco y audio binaural posicional para rastrear amenazas sin verlas.',
    stack: { engine: 'r3f-rapier', camera: 'Primera Persona (FPS Immersive)', lighting: 'Nocturno Linterna + Raycast Shadows', modules: ['physics', 'postfx', 'ai-npc', 'spatial-audio', 'hud-diegetic'] }
  },
  {
    id: 'tpl-2',
    title: 'APEX VANGUARD: ZERO HOUR',
    genre: 'Shooter Táctico',
    pitch: 'Operaciones nocturnas de extracción urbana en un complejo industrial lluvioso con balística realista, destrucción de cobertura ligera y escuadrones tácticos.',
    mechanics: [
      'Movimiento táctico con inclinación (lean Q/E), sprint táctico y control de retroceso procedural',
      'IA enemiga con flanqueo coordinado, supresión y búsqueda en última posición conocida',
      'Visión nocturna con intensificación de luz y láser IR visible solo con gafas NVG'
    ],
    artDirection: 'Asfalto mojado con reflejos especulares, hormigón brutalista, contenedores metálicos y lluvia con partículas iluminadas por farolas.',
    levelDesign: 'Almacén central de múltiples niveles (pasarelas superiores, ductos y patio exterior) con líneas de visión cruzadas y puntos de extracción dinámicos.',
    audioDesign: 'Disparos supersónicos con cola acústica urbana, casquillos cayendo según superficie y comunicaciones de radio filtradas.',
    stack: { engine: 'r3f-rapier', camera: 'Primera Persona (FPS Immersive)', lighting: 'Cyberpunk Neón + Niebla Volumétrica + Bloom', modules: ['physics', 'postfx', 'ai-npc', 'particles', 'spatial-audio'] }
  },
  {
    id: 'tpl-3',
    title: 'HORIZONTE DE CENIZA',
    genre: 'Mundo Abierto',
    pitch: 'Exploración vehicular y a pie en un archipiélago volcánico post-tormenta donde debes restaurar torres de telecomunicaciones usando un todoterreno físico.',
    mechanics: [
      'Conducción todoterreno con suspensión independiente, bloqueo de diferencial y cabrestante físico',
      'Clima dinámico que altera la tracción del terreno (barro, ceniza volcánica, roca húmeda)',
      'Escaneo topográfico 3D y despliegue de balizas de energía solar'
    ],
    artDirection: 'Paisajes volcánicos de alto contraste, roca basáltica negra, musgo esmeralda, cielos atmosféricos con dispersión de Rayleigh y neblina baja.',
    levelDesign: 'Terreno continuo de 4km² con picos montañosos, puentes colapsados, estaciones meteorológicas y rutas alternativas de escalada.',
    audioDesign: 'Motor con carga dinámica según RPM y pendiente, viento de altura procedural y crujido de grava bajo neumáticos.',
    stack: { engine: 'r3f-rapier', camera: 'Tercera Persona (Over-the-Shoulder)', lighting: 'Atardecer Dorado + God Rays + SSAO', modules: ['physics', 'postfx', 'particles', 'day-night', 'procedural'] }
  },
  {
    id: 'tpl-4',
    title: 'CHRONO DRIFT: TOUGE 2099',
    genre: 'Carreras Arcade/Sim',
    pitch: 'Descensos nocturnos de alta velocidad por pasos de montaña neofuturistas con física de derrape controlable, telemetría en tiempo real y tráfico dinámico.',
    mechanics: [
      'Modelo híbrido de agarre lateral con transferencia de pesos, freno de mano y turbo boost',
      'Cámara dinámica con FOV adaptativo a la velocidad, vibración de chasis y motion blur direccional',
      'Sistema de puntuación por ángulo de derrape, proximidad a guardarraíles y sectores cronometrados'
    ],
    artDirection: 'Carretera de montaña húmeda rodeada de bosques de pinos, barreras luminosas LED, chispas de roce metálico y estelas de luces traseras.',
    levelDesign: 'Trazado sinuoso de 8 kilómetros con horquillas cerradas, túneles iluminados y cambios bruscos de rasante.',
    audioDesign: 'Sonido de válvula blow-off, chirrido de neumáticos modulado por ángulo de deslizamiento y banda sonora synthwave reactiva.',
    stack: { engine: 'r3f-rapier', camera: 'Cámara Dinámica Cinematográfica', lighting: 'Cyberpunk Neón + Niebla Volumétrica + Bloom', modules: ['physics', 'postfx', 'particles', 'spatial-audio', 'hud-diegetic'] }
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('architect');
  const [selectedGenre, setSelectedGenre] = useState(GENRES[0].name);
  const [userPrompt, setUserPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Stack modular
  const [engine, setEngine] = useState('r3f-rapier');
  const [camera, setCamera] = useState(CAMERAS[0]);
  const [lighting, setLighting] = useState(LIGHTING[0]);
  const [activeModules, setActiveModules] = useState(['physics', 'postfx', 'ai-npc', 'spatial-audio', 'hud-diegetic']);

  // GDD actual
  const [gdd, setGdd] = useState(AAA_TEMPLATES[1]);

  // Co-piloto IA
  const [chatMessages, setChatMessages] = useState([
    { role: 'assistant', text: 'Arquitecto 3D en línea. Describe el juego que tienes en mente o pídeme que añada mecánicas, jefes finales o física avanzada.' }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isChatting, setIsChatting] = useState(false);

  // Bóveda y API Key
  const [savedProjects, setSavedProjects] = useState([]);
  const [copied, setCopied] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [apiKey, setApiKey] = useState('');
  const [tempApiKey, setTempApiKey] = useState('');

  const chatEndRef = useRef(null);

  useEffect(() => {
    const storedKey = localStorage.getItem('nexus3d_gemini_key') || '';
    setApiKey(storedKey);
    setTempApiKey(storedKey);

    try {
      const storedVault = JSON.parse(localStorage.getItem('nexus3d_vault') || '[]');
      setSavedProjects(storedVault);
    } catch {
      setSavedProjects([]);
    }
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  const saveApiKey = () => {
    const clean = tempApiKey.trim();
    localStorage.setItem('nexus3d_gemini_key', clean);
    setApiKey(clean);
    setShowSettings(false);
    setErrorMsg('');
  };

  const toggleModule = (modId) => {
    setActiveModules(prev =>
      prev.includes(modId) ? prev.filter(m => m !== modId) : [...prev, modId]
    );
  };

  const buildLovablePrompt = () => {
    const engineLabel = ENGINES.find(e => e.id === engine)?.name || engine;
    const modLabels = activeModules
      .map(id => MODULES.find(m => m.id === id)?.label)
      .filter(Boolean)
      .join(', ');

    return `Crea un videojuego 3D realista y jugable en el navegador titulado "${gdd.title}" (${gdd.genre}).

CONCEPTO Y LORE:
${gdd.pitch}

STACK TÉCNICO Y RENDERIZADO:
- Motor: ${engineLabel}
- Cámara: ${camera}
- Iluminación y Atmósfera: ${lighting}
- Módulos Activos: ${modLabels}

MECÁNICAS PRINCIPALES (IMPLEMENTAR CÓDIGO FUNCIONAL):
${gdd.mechanics.map((m, i) => `${i + 1}. ${m}`).join('
')}

DIRECCIÓN DE ARTE PBR Y ENTORNO 3D:
${gdd.artDirection}

DISEÑO DE NIVEL:
${gdd.levelDesign}

AUDIO ESPACIAL Y FEEDBACK:
${gdd.audioDesign}

REQUISITOS DE IMPLEMENTACIÓN EN LOVABLE:
- Construye una escena 3D completa e interactiva desde el primer segundo con controles fluidos (WASD + Mouse / PointerLock o controles táctiles adaptativos en móvil).
- Usa materiales PBR realistas (MeshStandardMaterial / MeshPhysicalMaterial con roughness, metalness y mapas procedurales).
- Incluye iluminación dinámica con sombras en tiempo real, niebla atmosférica y post-procesado (Bloom, ToneMapping ACESFilmic).
- Crea un HUD minimalista y diegético con indicadores de estado, mira central y menú de pausa/reinicio limpio.
- Asegura un rendimiento estable a 60 FPS optimizando geometrías instanciadas y luces.`;
  };

  const copyPrompt = () => {
    navigator.clipboard.writeText(buildLovablePrompt());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const callGeminiAPI = async (promptText, systemInstruction) => {
    const keyToUse = apiKey || import.meta.env.VITE_GEMINI_API_KEY || '';
    if (!keyToUse) {
      setShowSettings(true);
      throw new Error('Configura tu API Key de Gemini en el icono de engranaje superior para generar con IA.');
    }

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${keyToUse}`;
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemInstruction }] },
        contents: [{ parts: [{ text: promptText }] }],
        generationConfig: {
          temperature: 0.85,
          responseMimeType: 'application/json'
        }
      })
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData?.error?.message || `Error HTTP ${response.status} al conectar con Gemini.`);
    }

    const data = await response.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) throw new Error('Respuesta vacía del modelo.');
    return JSON.parse(rawText);
  };

  const handleGenerateGDD = async () => {
    if (!userPrompt.trim()) return;
    setIsGenerating(true);
    setErrorMsg('');

    const sysPrompt = `Eres un Director Creativo y Arquitecto de Videojuegos 3D AAA especializado en motores WebGL (Three.js, React Three Fiber, Rapier Physics).
Devuelve EXCLUSIVAMENTE un objeto JSON válido con esta estructura exacta:
{
  "title": "NOMBRE EPICO EN MAYUSCULAS",
  "genre": "${selectedGenre}",
  "pitch": "Sinopsis inmersiva y gancho jugable en 2-3 líneas",
  "mechanics": ["Mecánica 3D detallada 1", "Mecánica 3D detallada 2", "Mecánica 3D detallada 3", "Mecánica 3D detallada 4"],
  "artDirection": "Descripción técnica PBR, materiales, paleta cromática y atmósfera",
  "levelDesign": "Estructura espacial del mapa 3D, verticalidad y puntos de interés",
  "audioDesign": "Diseño sonoro espacial, efectos foley y música reactiva"
}`;

    try {
      const result = await callGeminiAPI(
        `Género: ${selectedGenre}. Idea del usuario: ${userPrompt}. Motor seleccionado: ${engine}. Cámara: ${camera}. Iluminación: ${lighting}.`,
        sysPrompt
      );
      setGdd(result);
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopilotSend = async () => {
    if (!chatInput.trim() || isChatting) return;
    const msg = chatInput.trim();
    setChatInput('');
    setChatMessages(prev => [...prev, { role: 'user', text: msg }]);
    setIsChatting(true);
    setErrorMsg('');

    const sysPrompt = `Eres el Co-Piloto de Diseño 3D de NEXUS. El usuario quiere modificar o expandir el juego actual.
Juego actual: ${JSON.stringify(gdd)}
Devuelve EXCLUSIVAMENTE un JSON con esta estructura:
{
  "reply": "Respuesta breve, técnica y entusiasta explicando qué agregaste al diseño",
  "updatedGdd": {
    "title": "...",
    "genre": "...",
    "pitch": "...",
    "mechanics": ["..."],
    "artDirection": "...",
    "levelDesign": "...",
    "audioDesign": "..."
  }
}`;

    try {
      const res = await callGeminiAPI(msg, sysPrompt);
      if (res.updatedGdd) setGdd(res.updatedGdd);
      setChatMessages(prev => [...prev, { role: 'assistant', text: res.reply || 'Arquitectura actualizada y sincronizada con el Prompt de Lovable.' }]);
    } catch (err) {
      setChatMessages(prev => [...prev, { role: 'assistant', text: `⚠️ ${err.message}` }]);
    } finally {
      setIsChatting(false);
    }
  };

  const saveToVault = () => {
    const entry = {
      id: Date.now().toString(),
      date: new Date().toLocaleDateString('es-ES'),
      gdd,
      stack: { engine, camera, lighting, modules: activeModules }
    };
    const updated = [entry, ...savedProjects];
    setSavedProjects(updated);
    localStorage.setItem('nexus3d_vault', JSON.stringify(updated));
  };

  const loadTemplateOrProject = (item) => {
    const targetGdd = item.gdd || item;
    const targetStack = item.stack || { engine: 'r3f-rapier', camera: CAMERAS[0], lighting: LIGHTING[0], modules: ['physics', 'postfx'] };
    setGdd(targetGdd);
    setEngine(targetStack.engine);
    setCamera(targetStack.camera);
    setLighting(targetStack.lighting);
    setActiveModules(targetStack.modules);
    setActiveTab('architect');
  };

  const deleteFromVault = (id) => {
    const updated = savedProjects.filter(p => p.id !== id);
    setSavedProjects(updated);
    localStorage.setItem('nexus3d_vault', JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen bg-[#06080d] text-slate-100 flex flex-col">
      {/* HEADER */}
      <header className="border-b border-slate-800/80 bg-[#0a0e17]/95 backdrop-blur-md sticky top-0 z-30 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
            <Cpu className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-sm sm:text-base tracking-wider text-white flex items-center gap-2">
              NEXUS 3D <span className="text-[10px] px-1.5 py-0.5 rounded bg-cyan-500/15 text-cyan-400 border border-cyan-500/30 font-mono">APK v1.0</span>
            </h1>
            <p className="text-[11px] text-slate-400 hidden sm:block">AI Game Architect • Lovable 3D Engine Compiler</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            onClick={() => setActiveTab('architect')}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition ${activeTab === 'architect' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'}`}
          >
            <Gamepad2 className="w-4 h-4" /> <span className="hidden md:inline">Estudio</span>
          </button>
          <button
            onClick={() => setActiveTab('library')}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition ${activeTab === 'library' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'}`}
          >
            <BookOpen className="w-4 h-4" /> <span className="hidden md:inline">Plantillas AAA</span>
          </button>
          <button
            onClick={() => setActiveTab('vault')}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition ${activeTab === 'vault' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'}`}
          >
            <FolderOpen className="w-4 h-4" /> <span className="hidden md:inline">Bóveda ({savedProjects.length})</span>
          </button>
          <button
            onClick={() => setShowSettings(true)}
            title="Configurar API Key de Gemini"
            className={`p-2 rounded-lg border transition ${apiKey ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400' : 'border-amber-500/50 bg-amber-500/15 text-amber-300 animate-pulse'}`}
          >
            <Key className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* MODAL API KEY */}
      {showSettings && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0d121d] border border-slate-700 rounded-2xl max-w-md w-full p-5 shadow-2xl">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-white flex items-center gap-2">
                <Key className="w-4 h-4 text-cyan-400" /> Configurar Gemini API Key
              </h3>
              <button onClick={() => setShowSettings(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-slate-400 mb-4 leading-relaxed">
              Para generar ideas y usar el Co-Piloto IA directamente desde tu APK en Android, pega tu clave gratuita de <strong className="text-cyan-400">Google AI Studio</strong>. Se guarda localmente en tu dispositivo.
            </p>
            <input
              type="password"
              value={tempApiKey}
              onChange={(e) => setTempApiKey(e.target.value)}
              placeholder="AIzaSy..."
              className="w-full bg-[#06080d] border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white font-mono focus:outline-none focus:border-cyan-500 mb-4"
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowSettings(false)}
                className="px-4 py-2 rounded-xl text-xs text-slate-400 hover:bg-slate-800"
              >
                Cancelar
              </button>
              <button
                onClick={saveApiKey}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-cyan-500 hover:bg-cyan-400 text-slate-950 transition"
              >
                Guardar Clave
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CONTENIDO PRINCIPAL */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-3 sm:p-5">
        {errorMsg && (
          <div className="mb-4 p-3 rounded-xl bg-red-500/15 border border-red-500/40 text-red-200 text-xs flex items-center justify-between gap-2">
            <span className="flex items-center gap-2"><AlertCircle className="w-4 h-4 shrink-0 text-red-400" /> {errorMsg}</span>
            <button onClick={() => setErrorMsg('')} className="text-red-300 hover:text-white"><X className="w-4 h-4" /></button>
          </div>
        )}

        {activeTab === 'architect' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* COLUMNA IZQUIERDA: GENERADOR + STACK */}
            <div className="lg:col-span-5 space-y-5">
              {/* Núcleo de Ideación */}
              <section className="bg-[#0b101b] border border-slate-800/90 rounded-2xl p-4 shadow-xl">
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                  <h2 className="font-semibold text-sm text-white uppercase tracking-wider">1. Núcleo de Ideación 3D</h2>
                </div>

                <div className="grid grid-cols-2 gap-2 mb-3">
                  {GENRES.map((g) => {
                    const Icon = g.icon;
                    const active = selectedGenre === g.name;
                    return (
                      <button
                        key={g.id}
                        onClick={() => setSelectedGenre(g.name)}
                        className={`p-2.5 rounded-xl border text-left transition flex items-start gap-2 ${
                          active
                            ? 'bg-cyan-500/15 border-cyan-500/50 text-white'
                            : 'bg-[#070a11] border-slate-800/80 text-slate-400 hover:border-slate-700'
                        }`}
                      >
                        <Icon className={`w-4 h-4 mt-0.5 shrink-0 ${active ? 'text-cyan-400' : 'text-slate-500'}`} />
                        <div>
                          <div className="text-xs font-semibold leading-tight">{g.name}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <textarea
                  rows={3}
                  value={userPrompt}
                  onChange={(e) => setUserPrompt(e.target.value)}
                  placeholder="Ej: Un juego táctico en una plataforma petrolera en medio de una tormenta eléctrica donde debes desactivar drones autónomos..."
                  className="w-full bg-[#06080d] border border-slate-800 rounded-xl p-3 text-xs sm:text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500 mb-3 resize-none"
                />

                <button
                  onClick={handleGenerateGDD}
                  disabled={isGenerating || !userPrompt.trim()}
                  className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 disabled:opacity-50 text-slate-950 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20 transition"
                >
                  {isGenerating ? (
                    <><RefreshCw className="w-4 h-4 animate-spin" /> Arquitectando Mundo 3D...</>
                  ) : (
                    <><Zap className="w-4 h-4" /> Generar Arquitectura AAA + Prompt</>
                  )}
                </button>
              </section>

              {/* Stack Técnico Modular */}
              <section className="bg-[#0b101b] border border-slate-800/90 rounded-2xl p-4 shadow-xl space-y-3.5">
                <div className="flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-cyan-400" />
                  <h2 className="font-semibold text-sm text-white uppercase tracking-wider">2. Stack Técnico Lovable</h2>
                </div>

                <div>
                  <label className="text-[11px] text-slate-400 font-medium block mb-1.5">Motor WebGL / Física</label>
                  <div className="space-y-1.5">
                    {ENGINES.map((eng) => (
                      <button
                        key={eng.id}
                        onClick={() => setEngine(eng.id)}
                        className={`w-full px-3 py-2 rounded-xl border text-left transition flex items-center justify-between ${
                          engine === eng.id
                            ? 'bg-cyan-500/15 border-cyan-500/50 text-white'
                            : 'bg-[#070a11] border-slate-800/80 text-slate-400'
                        }`}
                      >
                        <div>
                          <div className="text-xs font-semibold">{eng.name}</div>
                          <div className="text-[10px] text-slate-500">{eng.desc}</div>
                        </div>
                        <Box className={`w-4 h-4 ${engine === eng.id ? 'text-cyan-400' : 'text-slate-600'}`} />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label className="text-[11px] text-slate-400 font-medium flex items-center gap-1 mb-1">
                      <Eye className="w-3 h-3 text-cyan-400" /> Cámara
                    </label>
                    <select
                      value={camera}
                      onChange={(e) => setCamera(e.target.value)}
                      className="w-full bg-[#06080d] border border-slate-800 rounded-xl px-2.5 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                    >
                      {CAMERAS.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-[11px] text-slate-400 font-medium flex items-center gap-1 mb-1">
                      <Sun className="w-3 h-3 text-amber-400" /> Iluminación
                    </label>
                    <select
                      value={lighting}
                      onChange={(e) => setLighting(e.target.value)}
                      className="w-full bg-[#06080d] border border-slate-800 rounded-xl px-2.5 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                    >
                      {LIGHTING.map(l => <option key={l} value={l}>{l}</option>)}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-[11px] text-slate-400 font-medium block mb-1.5">Módulos 3D Activos</label>
                  <div className="flex flex-wrap gap-1.5">
                    {MODULES.map((mod) => {
                      const active = activeModules.includes(mod.id);
                      return (
                        <button
                          key={mod.id}
                          onClick={() => toggleModule(mod.id)}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition ${
                            active
                              ? 'bg-cyan-500/20 border-cyan-500/50 text-cyan-300'
                              : 'bg-[#070a11] border-slate-800 text-slate-500 hover:text-slate-300'
                          }`}
                        >
                          {active ? '✓ ' : '+ '}{mod.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </section>
            </div>

            {/* COLUMNA DERECHA: GDD + PROMPT LOVABLE + COPILOTO */}
            <div className="lg:col-span-7 space-y-5">
              {/* Documento de Diseño (GDD) */}
              <section className="bg-[#0b101b] border border-slate-800/90 rounded-2xl p-4 sm:p-5 shadow-xl">
                <div className="flex flex-wrap items-start justify-between gap-2 pb-3 mb-4 border-b border-slate-800">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/30">
                      {gdd.genre}
                    </span>
                    <h2 className="text-lg sm:text-xl font-extrabold text-white mt-1.5 tracking-tight">{gdd.title}</h2>
                  </div>
                  <button
                    onClick={saveToVault}
                    className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 flex items-center gap-1.5 transition"
                  >
                    <Save className="w-3.5 h-3.5 text-cyan-400" /> Guardar en Bóveda
                  </button>
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4 bg-[#070a11] p-3 rounded-xl border border-slate-800/70">
                  {gdd.pitch}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
                  <div className="bg-[#070a11] p-3 rounded-xl border border-slate-800/70">
                    <h3 className="text-xs font-bold text-cyan-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5" /> Mecánicas 3D Core
                    </h3>
                    <ul className="space-y-1.5 text-xs text-slate-300">
                      {gdd.mechanics?.map((m, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <ChevronRight className="w-3.5 h-3.5 text-cyan-500 shrink-0 mt-0.5" />
                          <span>{m}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <div className="bg-[#070a11] p-3 rounded-xl border border-slate-800/70">
                      <h3 className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5" /> Dirección de Arte PBR
                      </h3>
                      <p className="text-xs text-slate-300 leading-relaxed">{gdd.artDirection}</p>
                    </div>
                    <div className="bg-[#070a11] p-3 rounded-xl border border-slate-800/70">
                      <h3 className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                        <Map className="w-3.5 h-3.5" /> Diseño de Nivel
                      </h3>
                      <p className="text-xs text-slate-300 leading-relaxed">{gdd.levelDesign}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-[#070a11] p-3 rounded-xl border border-slate-800/70 mb-4">
                  <h3 className="text-xs font-bold text-purple-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                    <Volume2 className="w-3.5 h-3.5" /> Audio Espacial 3D
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{gdd.audioDesign}</p>
                </div>

                {/* PROMPT MAESTRO COMPILADO PARA LOVABLE */}
                <div className="bg-[#05070b] border border-cyan-500/40 rounded-xl overflow-hidden">
                  <div className="bg-cyan-950/40 px-3.5 py-2 border-b border-cyan-500/30 flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-cyan-300 flex items-center gap-1.5">
                      <Code2 className="w-4 h-4" /> PROMPT MAESTRO PARA LOVABLE.DEV
                    </span>
                    <button
                      onClick={copyPrompt}
                      className="px-2.5 py-1 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-[11px] flex items-center gap-1 transition"
                    >
                      {copied ? <><Check className="w-3.5 h-3.5" /> ¡Copiado!</> : <><Copy className="w-3.5 h-3.5" /> Copiar Prompt</>}
                    </button>
                  </div>
                  <pre className="p-3.5 text-[11px] font-mono text-slate-300 whitespace-pre-wrap max-h-56 overflow-y-auto leading-relaxed">
                    {buildLovablePrompt()}
                  </pre>
                </div>
              </section>

              {/* Co-Piloto Creativo IA */}
              <section className="bg-[#0b101b] border border-slate-800/90 rounded-2xl p-4 shadow-xl">
                <div className="flex items-center gap-2 mb-3">
                  <Terminal className="w-4 h-4 text-cyan-400" />
                  <h2 className="font-semibold text-sm text-white uppercase tracking-wider">Co-Piloto Creativo 3D</h2>
                </div>

                <div className="bg-[#06080d] border border-slate-800/80 rounded-xl p-3 h-44 overflow-y-auto space-y-2.5 mb-3">
                  {chatMessages.map((m, i) => (
                    <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[85%] px-3 py-2 rounded-xl text-xs leading-relaxed ${
                        m.role === 'user'
                          ? 'bg-cyan-600 text-white'
                          : 'bg-slate-800/90 text-slate-200 border border-slate-700/60'
                      }`}>
                        {m.text}
                      </div>
                    </div>
                  ))}
                  {isChatting && (
                    <div className="text-xs text-cyan-400 font-mono animate-pulse">Procesando cambios en la arquitectura 3D...</div>
                  )}
                  <div ref={chatEndRef} />
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleCopilotSend()}
                    placeholder="Ej: Agrega un jefe final mecánico y clima con tormenta de arena..."
                    className="flex-1 bg-[#06080d] border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                  />
                  <button
                    onClick={handleCopilotSend}
                    disabled={isChatting || !chatInput.trim()}
                    className="px-3.5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50 text-slate-950 font-bold transition"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </section>
            </div>
          </div>
        )}

        {/* PESTAÑA PLANTILLAS AAA */}
        {activeTab === 'library' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {AAA_TEMPLATES.map((tpl) => (
              <div key={tpl.id} className="bg-[#0b101b] border border-slate-800 rounded-2xl p-5 flex flex-col justify-between hover:border-cyan-500/40 transition">
                <div>
                  <span className="text-[10px] font-mono uppercase text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/30">
                    {tpl.genre}
                  </span>
                  <h3 className="text-lg font-bold text-white mt-2">{tpl.title}</h3>
                  <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{tpl.pitch}</p>
                  <div className="mt-3 space-y-1">
                    {tpl.mechanics.slice(0, 2).map((m, i) => (
                      <div key={i} className="text-[11px] text-slate-300 flex items-center gap-1.5">
                        <ChevronRight className="w-3 h-3 text-cyan-400 shrink-0" /> {m}
                      </div>
                    ))}
                  </div>
                </div>
                <button
                  onClick={() => loadTemplateOrProject(tpl)}
                  className="mt-4 w-full py-2 rounded-xl bg-cyan-500/15 hover:bg-cyan-500 text-cyan-300 hover:text-slate-950 border border-cyan-500/40 font-semibold text-xs transition"
                >
                  Cargar en Estudio 3D
                </button>
              </div>
            ))}
          </div>
        )}

        {/* PESTAÑA BÓVEDA */}
        {activeTab === 'vault' && (
          <div>
            {savedProjects.length === 0 ? (
              <div className="bg-[#0b101b] border border-slate-800 rounded-2xl p-10 text-center">
                <FolderOpen className="w-10 h-10 text-slate-600 mx-auto mb-2" />
                <p className="text-sm text-slate-400">Tu bóveda está vacía. Guarda un proyecto desde el Estudio para verlo aquí.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {savedProjects.map((proj) => (
                  <div key={proj.id} className="bg-[#0b101b] border border-slate-800 rounded-2xl p-4 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono text-cyan-400">{proj.gdd.genre}</span>
                        <span className="text-[10px] text-slate-500">{proj.date}</span>
                      </div>
                      <h3 className="text-base font-bold text-white mt-1">{proj.gdd.title}</h3>
                      <p className="text-xs text-slate-400 mt-1 line-clamp-2">{proj.gdd.pitch}</p>
                    </div>
                    <div className="flex gap-2 mt-4">
                      <button
                        onClick={() => loadTemplateOrProject(proj)}
                        className="flex-1 py-2 rounded-xl bg-cyan-500/20 hover:bg-cyan-500 text-cyan-300 hover:text-slate-950 font-semibold text-xs transition"
                      >
                        Abrir Proyecto
                      </button>
                      <button
                        onClick={() => deleteFromVault(proj.id)}
                        className="p-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
