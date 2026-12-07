/* Ciudadanía Digital CDMX — datos de ruta, mitos, biblioteca, aliados y referencias APA */
window.SITE_DATA = {
  RUTA: [
    {
      name: 'Redes y conectividad',
      cert: 'Cisco Networking Academy · CCNA / Networking Basics',
      time: 'Principiante a intermedio',
      desc: 'Comprende cómo viajan los datos, protocolos IP, ruteo, switching y fundamentos de redes seguras.',
      start: 'Inicia con Networking Basics en Cisco NetAcad y practica topologías básicas en Packet Tracer.',
      url: 'https://www.netacad.com/es/badges-certifications'
    },
    {
      name: 'Nube (Cloud)',
      cert: 'AWS Cloud Practitioner / Microsoft Azure AZ-900',
      time: 'Principiante',
      desc: 'Aprende modelos de servicio (IaaS, PaaS, SaaS), arquitectura en la nube, costos, seguridad y alta disponibilidad.',
      start: 'Revisa los fundamentos de nube en AWS Educate o Microsoft Learn y realiza laboratorios guiados.',
      url: 'https://aws.amazon.com/es/certification/'
    },
    {
      name: 'Ciberseguridad',
      cert: 'Cisco CyberOps / Fundamentos de Seguridad Digital',
      time: 'Principiante a intermedio',
      desc: 'Identifica amenazas como phishing, ingeniería social, malware y vulnerabilidades, además de controles de defensa.',
      start: 'Domina autenticación en dos pasos, gestión de contraseñas, análisis de amenazas y guías CERT-MX.',
      url: 'https://www.netacad.com/es/badges-certifications'
    },
    {
      name: 'Desarrollo y carrera digital',
      cert: 'Crece con Google / Microsoft Learn / Oracle University',
      time: 'Principiante a intermedio',
      desc: 'Desarrolla habilidades en web, soporte TI, análisis de datos, bases de datos y programación con enfoque práctico.',
      start: 'Elige una ruta guiada con proyectos reales y respalda tus competencias con certificaciones oficiales.',
      url: 'https://crece.withgoogle.com/certificados/'
    },
    {
      name: 'Inteligencia artificial y datos',
      cert: 'Google AI Essentials / Microsoft AI Fundamentals',
      time: 'Principiante a intermedio',
      desc: 'Comprende cómo funcionan los modelos de IA, el análisis de datos, los sesgos algorítmicos y la gobernanza ética.',
      start: 'Practica verificación de respuestas, redacción de prompts claros y criterios de uso responsable.',
      url: 'https://ai.google'
    }
  ],

  MYTHS: [
    [
      '“Si navego en modo incógnito soy totalmente invisible.”',
      'El modo incógnito evita guardar historial local en tu navegador, pero tu proveedor de Internet, red escolar/laboral y los sitios visitados aún pueden registrar actividad.'
    ],
    [
      '“La IA siempre dice la verdad y no necesita verificarse.”',
      'Los sistemas de IA pueden cometer errores, inventar datos o reflejar sesgos de entrenamiento. Siempre debes contrastar información importante en fuentes confiables.'
    ],
    [
      '“Usar una contraseña corta pero fácil de recordar basta.”',
      'Las claves cortas o repetidas son vulnerables a ataques automatizados. Usa contraseñas largas y únicas por cuenta junto con verificación en dos pasos.'
    ],
    [
      '“Solo las grandes empresas o bancos sufren fraudes digitales.”',
      'Cualquier persona que use mensajería, redes sociales o banca en línea puede recibir intentos de phishing o engaños. La prevención aplica a todos.'
    ],
    [
      '“Si borro una publicación ya no existe en ningún lado.”',
      'Otras personas o sistemas pudieron hacer capturas, copias o respaldos antes de que la eliminaras. Piensa antes de publicar.'
    ],
    [
      '“La inteligencia artificial va a reemplazar todo criterio humano.”',
      'La IA apoya y acelera tareas, pero el juicio ético, la empatía, la toma de decisiones y la responsabilidad siguen siendo humanos.'
    ]
  ],

  LIBRARY: [
    { id: 'inf-01', cat: 'infografia', title: 'México Conectado en Cifras', src: 'assets/infografias/infografia_01_mexico_conectado.jpg' },
    { id: 'inf-02', cat: 'infografia', title: '¿Qué es la Ciudadanía Digital?', src: 'assets/infografias/infografia_02_que_es_ciudadania_digital.jpg' },
    { id: 'inf-03', cat: 'infografia', title: 'Radar Anti-Phishing', src: 'assets/infografias/infografia_03_detectar_phishing.jpg' },
    { id: 'inf-04', cat: 'infografia', title: 'Escudo de Datos Personales', src: 'assets/infografias/infografia_04_protege_datos.jpg' },
    { id: 'inf-05a', cat: 'infografia', title: 'Servicios Digitales en la CDMX', src: 'assets/infografias/infografia_05_servicios_cdmx.jpg' },
    { id: 'inf-05b', cat: 'infografia', title: 'Ingeniería Social: el arte del engaño', src: 'assets/infografias/infografia_05_ingenieria_social.jpg' },
    { id: 'inf-05c', cat: 'infografia', title: 'Puntos de WiFi Gratuito en CDMX', src: 'assets/infografias/infografia_05_mapa_wifi_cdmx.jpg' },
    { id: 'inf-06a', cat: 'infografia', title: 'Ruta de Certificaciones Tecnológicas', src: 'assets/infografias/infografia_06_ruta_certificaciones.jpg' },
    { id: 'inf-06b', cat: 'infografia', title: 'Tecnologías Emergentes en Latinoamérica', src: 'assets/infografias/infografia_06_tecnologias_emergentes_latam.jpg' },
    { id: 'inf-07', cat: 'infografia', title: 'Ciudadanía Digital en Latinoamérica', src: 'assets/infografias/infografia_07_latinoamerica.jpg' },
    { id: 'inf-08', cat: 'infografia', title: 'IA Responsable', src: 'assets/infografias/infografia_08_ia_responsable.jpg' },
    { id: 'inf-09', cat: 'infografia', title: 'Innovación Digital Mexicana', src: 'assets/infografias/infografia_09_innovacion_mexicana.jpg' },
    { id: 'inf-10', cat: 'infografia', title: 'Ecosistema Digital de México', src: 'assets/infografias/infografia_10_ecosistema_aliados.jpg' },

    { id: 'his-01', cat: 'historieta', title: 'Sofía y la Bitácora Conectada', src: 'assets/historietas/historieta_01_sofia_ciudadano_digital.jpg' },
    { id: 'his-02', cat: 'historieta', title: 'Alex y el Bulo Viral', src: 'assets/historietas/historieta_02_alex_noticia_falsa.jpg' },
    { id: 'his-03', cat: 'historieta', title: 'Laura y el Laboratorio Ético de IA', src: 'assets/historietas/historieta_03_laura_ia_responsable.jpg' },
    { id: 'his-04', cat: 'historieta', title: 'Verificando Noticias en la CDMX', src: 'assets/historietas/historieta_04_verificar_noticias_cdmx.jpg' },
    { id: 'his-05', cat: 'historieta', title: 'Sofía y la IA como Guía de Estudio', src: 'assets/historietas/historieta_05_sofia_ia_guia_estudio.jpg' },
    { id: 'his-06', cat: 'historieta', title: 'Cero Ciberacoso: Bloquear y Pedir Apoyo', src: 'assets/historietas/historieta_06_ciberacoso_apoyo.jpg' },

    { id: 'car-01', cat: 'caricatura', title: 'Del Caos de Alertas al Control Digital', src: 'assets/caricaturas/caricatura_01_antes_despues.jpg' },
    { id: 'car-02', cat: 'caricatura', title: 'La Bóveda de 123456', src: 'assets/caricaturas/caricatura_02_contrasena_123456.jpg' },
    { id: 'car-03', cat: 'caricatura', title: 'Aceptar Todo Sin Leer', src: 'assets/caricaturas/caricatura_03_cookies_sin_leer.jpg' },
    { id: 'car-04', cat: 'caricatura', title: 'Sin Práctica No Hay Dominio', src: 'assets/caricaturas/caricatura_04_experiencia_sin_estudiar.jpg' },
    { id: 'car-05', cat: 'caricatura', title: 'Tu Copiloto, No Tu Reemplazo', src: 'assets/caricaturas/caricatura_05_ia_no_hace_tarea.jpg' },

    { id: 'map-01', cat: 'mapa', title: 'Ecosistema Digital CDMX', src: 'assets/mapas/mapa_01_ecosistema_cdmx.jpg' },
    { id: 'map-02', cat: 'mapa', title: 'Iniciativas Digitales en Latinoamérica', src: 'assets/mapas/mapa_02_iniciativas_latam.jpg' },
    { id: 'map-03', cat: 'mapa', title: 'Organizaciones y Aliados', src: 'assets/mapas/mapa_03_organizaciones_aliados.jpg' },

    { id: 'lin-01', cat: 'linea', title: 'Evolución Digital de México y CDMX', src: 'assets/lineas/linea_tiempo_01_evolucion_cdmx.jpg' },
    { id: 'lin-02', cat: 'linea', title: 'Empresas Mexicanas de Tecnología', src: 'assets/lineas/linea_tiempo_02_empresas_mexicanas.jpg' },

    { id: 'vid-01', cat: 'video', title: 'Bienvenidos a la Ciudadanía Digital CDMX', src: 'assets/videos/video_01_inicio.mp4', thumb: 'assets/posters/video_01_inicio.jpg' },
    { id: 'vid-02', cat: 'video', title: 'Ciudadanía Digital en 60 segundos', src: 'assets/videos/video_02_ciudadania_digital.mp4', thumb: 'assets/posters/video_02_ciudadania_digital.jpg' },
    { id: 'vid-03', cat: 'video', title: '5 errores que ponen en riesgo tu seguridad digital', src: 'assets/videos/video_03_seguridad_digital.mp4', thumb: 'assets/posters/video_03_seguridad_digital.jpg' },
    { id: 'vid-04', cat: 'video', title: 'Así se transforma digitalmente la CDMX', src: 'assets/videos/video_04_cdmx_digital.mp4', thumb: 'assets/posters/video_04_cdmx_digital.jpg' },
    { id: 'vid-05', cat: 'video', title: 'Cómo iniciar tu carrera tecnológica', src: 'assets/videos/video_05_carrera_tecnologica.mp4', thumb: 'assets/posters/video_05_carrera_tecnologica.jpg' },
    { id: 'vid-06', cat: 'video', title: '¿Qué puede aprender México de Latinoamérica?', src: 'assets/videos/video_06_latinoamerica.mp4', thumb: 'assets/posters/video_06_latinoamerica.jpg' },
    { id: 'vid-07', cat: 'video', title: 'Profesiones digitales del futuro', src: 'assets/videos/video_07_profesiones_futuro.mp4', thumb: 'assets/posters/video_07_profesiones_futuro.jpg' },
    { id: 'vid-08', cat: 'video', title: 'Empresas mexicanas que innovan', src: 'assets/videos/video_08_empresas_mexicanas.mp4', thumb: 'assets/posters/video_08_empresas_mexicanas.jpg' }
  ],

  ORGS: [
    { name: 'INEGI', desc: 'Estadísticas nacionales sobre disponibilidad y uso de tecnologías de la información (ENDUTIH).', url: 'https://www.inegi.org.mx/programas/endutih/2025/' },
    { name: 'ADIP CDMX', desc: 'Agencia Digital de Innovación Pública: conectividad, datos abiertos y transformación digital en la CDMX.', url: 'https://datos.cdmx.gob.mx/is/organization/9cee1e21-29ae-4424-b4c6-3c6226a4cb97?organization=agencia-digital-de-innovacion-publica&_tags_limit=0&_groups_limit=0' },
    { name: 'PILARES CDMX', desc: 'Puntos de Innovación, Libertad, Arte, Educación y Saberes con ciberescuelas y talleres comunitarios.', url: 'https://pilares.cdmx.gob.mx' },
    { name: 'Llave CDMX', desc: 'Identidad digital única para realizar trámites y servicios en línea del Gobierno de la CDMX.', url: 'https://llave.cdmx.gob.mx' },
    { name: 'Guardia Nacional CERT-MX', desc: 'Centro de respuesta a incidentes cibernéticos y orientación preventiva ante fraudes y phishing.', url: 'https://www.gob.mx/gncertmx/articulos/ciberseguridad-ciudadana-400935' },
    { name: 'INAI', desc: 'Guías y recomendaciones para la protección de datos personales y privacidad.', url: 'https://inicio.inai.org.mx/GuiasTitulares/5RecomendacionesPDP_Web.pdf' },
    { name: 'IPN', desc: 'Institución de educación superior pública con divulgación científica, tecnológica y ciudadanía digital.', url: 'https://www.ipn.mx/cenac/notas-tics/ver-detalle.html?n=143' },
    { name: 'UNESCO', desc: 'Marcos internacionales sobre ciudadanía digital, alfabetización mediática e información y políticas públicas.', url: 'https://www.unesco.org' },
    { name: 'CEPAL', desc: 'Análisis regional sobre transformación digital, conectividad, gobierno electrónico y gobernanza de IA.', url: 'https://www.cepal.org' },
    { name: 'Cisco Networking Academy', desc: 'Formación y certificaciones en redes, conectividad, IoT y ciberseguridad.', url: 'https://www.netacad.com/es/badges-certifications' },
    { name: 'Google Safety & Crece con Google', desc: 'Seguridad familiar en línea y programas de capacitación y certificación profesional.', url: 'https://safety.google' },
    { name: 'Microsoft Learn & Security', desc: 'Rutas de aprendizaje en nube, desarrollo, IA y guías de seguridad digital.', url: 'https://learn.microsoft.com/es-es/' }
  ],

  APA: [
    'Agencia Digital de Innovación Pública de la Ciudad de México [ADIP CDMX]. (2025). <i>Datos abiertos y conectividad en la Ciudad de México</i>. Gobierno de la Ciudad de México. https://datos.cdmx.gob.mx/',
    'Comisión Económica para América Latina y el Caribe [CEPAL]. (2024). <i>Gobernanza de la inteligencia artificial en América Latina y el Caribe</i>. Naciones Unidas. https://repositorio.cepal.org/',
    'Diario Oficial de la Federación [DOF]. (2026). <i>Plan Nacional de Conectividad 2026–2030</i>. Secretaría de Gobernación.',
    'Guardia Nacional CERT-MX. (2024). <i>Ciberseguridad ciudadana y recomendaciones ante el phishing</i>. Gobierno de México. https://www.gob.mx/gncertmx',
    'Instituto Nacional de Estadística y Geografía [INEGI]. (2026). <i>Encuesta Nacional sobre Disponibilidad y Uso de Tecnologías de la Información en los Hogares (ENDUTIH) 2025</i>. INEGI. https://www.inegi.org.mx/programas/endutih/2025/',
    'Instituto Nacional de Transparencia, Acceso a la Información y Protección de Datos Personales [INAI]. (2023). <i>5 recomendaciones para proteger tus datos personales</i>. INAI. https://inicio.inai.org.mx/',
    'Organización de las Naciones Unidas para la Educación, la Ciencia y la Cultura [UNESCO]. (2020). <i>Ciudadanía digital como política pública</i>. UNESCO. https://unesdoc.unesco.org/',
    'Organización para la Cooperación y el Desarrollo Económicos [OCDE]. (2026). <i>Digital Government Outlook 2026: Country notes</i>. OECD Publishing. https://www.oecd.org/'
  ]
};