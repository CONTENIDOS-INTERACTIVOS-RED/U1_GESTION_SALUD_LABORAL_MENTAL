export default {
  global: {
    numeroUnidad: '1',
    tituloUnidad: 'Salud Mental y Bienestar Integral en el Ámbito Laboral',
  },
  menuPrincipal: {
    menu: [
      {
        nombreRuta: 'introduccion',
        icono: 'fas fa-info-circle',
        titulo: 'Introducción',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'tema1',
        icono: 'far fa-file-alt',
        numero: '1',
        titulo: 'Salud mental y bienestar integral en el ámbito laboral',
        desarrolloContenidos: true,
        subMenu: [
          {
            icono: 'far fa-file-alt',
            numero: '1.1',
            titulo: 'Conceptos fundamentales de salud mental laboral',
            hash: 't_1_1',
          },
          {
            icono: 'far fa-file-alt',
            numero: '1.2',
            titulo: 'Factores y dinámicas clave en la salud mental laboral',
            hash: 't_1_2',
          },
          {
            icono: 'far fa-file-alt',
            numero: '1.3',
            titulo: 'Contexto colombiano y gestión del bienestar',
            hash: 't_1_3',
          },
        ],
      },
      {
        nombreRuta: 'tema2',
        icono: 'far fa-file-alt',
        numero: '2',
        titulo: 'Análisis de necesidades y evaluación psicosocial',
        desarrolloContenidos: true,
        subMenu: [
          {
            icono: 'far fa-file-alt',
            numero: '2.1',
            titulo: 'Herramientas de evaluación del riesgo psicosocial',
            hash: 't_2_1',
          },
        ],
      },
      {
        nombreRuta: 'tema3',
        icono: 'far fa-file-alt',
        numero: '3',
        titulo: 'Diseño de estrategias de promoción del bienestar ',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'tema4',
        icono: 'far fa-file-alt',
        numero: '4',
        titulo:
          'Indicadores de Desempeño en Programas de Salud Mental y Medicina del Trabajo',
        desarrolloContenidos: true,
        subMenu: [
          {
            icono: 'far fa-file-alt',
            numero: '4.1',
            titulo: 'Productividad',
            hash: 't_4_1',
          },
          {
            icono: 'far fa-file-alt',
            numero: '4.2',
            titulo: 'Absentismo',
            hash: 't_4_2',
          },
          {
            icono: 'far fa-file-alt',
            numero: '4.3',
            titulo: 'Satisfacción laboral',
            hash: 't_4_3',
          },
        ],
      },
      {
        nombreRuta: 'sintesis',
        titulo: 'Síntesis',
        desarrolloContenidos: true,
      },
    ],
    subMenu: [
      // {
      //   nombreRuta: 'actividad',
      //   icono: 'far fa-question-circle',
      //   titulo: 'Actividad didáctica',
      //   desarrolloContenidos: true,
      // },
      {
        nombreRuta: 'glosario',
        icono: 'fas fa-sort-alpha-down',
        titulo: 'Glosario',
      },
      // {
      //   nombreRuta: 'complementario',
      //   icono: 'far fa-folder-open',
      //   titulo: 'Material complementario',
      // },
      {
        icono: 'fas fa-book',
        titulo: 'Referencias bibliográficas',
        nombreRuta: 'referencias',
      },
      {
        icono: 'fas fa-download',
        titulo: 'Descargar material',
        download: 'downloads/material.zip',
      },
    ],
  },
  referencias: [
    {
      referencia:
        'Eurofound. (2021). <em>European Working Conditions Survey</em>. European Foundation for the Improvement of Living and Working Conditions.',
      link:
        'https://www.eurofound.europa.eu/surveys/european-working-conditions-surveys',
    },
    {
      referencia:
        'Eurofound. (s.f.). <em>Sitio web oficial</em>. European Foundation for the Improvement of Living and Working Conditions.',
      link: 'https://www.eurofound.europa.eu/',
    },
    {
      referencia:
        'Gil-Monte, P. R. (2016). <em>Riesgos psicosociales y bienestar laboral: Evaluación e intervención</em>. Pirámide.',
      link: '',
    },
    {
      referencia:
        'Ministerio del Trabajo de Colombia. (2022). <em>Resolución 2764 de 2022: Por la cual se adopta la Batería de instrumentos para la evaluación de factores de riesgo psicosocial y guías técnicas correspondientes</em>. Diario Oficial No. 51.182.',
      link: '',
    },
    {
      referencia:
        'Diener, E. (1984). <em>Subjective well-being</em>. Psychological Bulletin, 95(3), 542–575.',
      link: '',
    },
    {
      referencia:
        'Ministerio del Trabajo de Colombia. (2022). <em>Resolución 2764 de 2022: Batería de Instrumentos y Guía Técnica General para factores psicosociales</em>. Diario Oficial 52 106.',
      link: '',
    },
    {
      referencia:
        'Congreso de Colombia. (2022). <em>Ley 2191 de 2022: Por medio de la cual se regula la desconexión laboral</em>. Diario Oficial 51 899.',
      link: '',
    },
    {
      referencia:
        'Gil-Monte, P. R. (2005). <em>El síndrome de quemarse por el trabajo (<em>burnout</em>): Una enfermedad laboral en la sociedad del bienestar</em>. Pirámide.',
      link: '',
    },
    {
      referencia:
        'Organización Mundial de la Salud. (2022). <em>Mental health in the workplace: return on investment</em>. OMS.',
      link:
        'https://www.who.int/news-room/fact-sheets/detail/mental-health-at-work',
    },
    {
      referencia:
        'Organización Mundial de la Salud. (s.f.). <em>Sitio web oficial</em>. OMS.',
      link: 'https://www.who.int',
    },
    {
      referencia:
        'Guerrero-Figueroa, G., Otero, S., & Guerrero, M. (2024). <em>Salario emocional y sus efectos en la productividad laboral: un análisis desde el bienestar emocional y psicológico</em>. Revista Saber, Ciencia y Libertad, 19(2), 378–393.',
      link: 'https://doi.org/10.18041/2382-3240/saber.2024v19n2.12288',
    },
    {
      referencia:
        'Gallego, S., & Gamboa Ramírez, M. A. (2021). <em>Estrategias de reintegro laboral luego de ausencias por problemas de salud mental en trabajadores: una revisión sistemática 2009–2019</em>. Avances en Psicología Latinoamericana, 39(2), 1–17.',
      link:
        'http://www.scielo.org.co/scielo.php?script=sci_arttext&pid=S1794-47242021000200206',
    },
  ],
  glosario: [
    {
      termino: 'Acoso laboral',
      significado:
        'Conducta persistente de hostigamiento que genera intimidación y afecta la salud mental del trabajador.',
    },
    {
      termino: 'Ansiedad',
      significado:
        'Estado emocional caracterizado por sentimientos de tensión, preocupación y cambios fisiológicos.',
    },
    {
      termino: 'Autocuidado',
      significado:
        'Conjunto de acciones personales orientadas a preservar el bienestar físico, mental y social.',
    },
    {
      termino: 'Bienestar laboral',
      significado:
        'Estado de satisfacción y equilibrio entre las exigencias del trabajo y las capacidades personales.',
    },
    {
      termino: '<em>Burnout</em>',
      significado:
        'Síndrome de desgaste profesional causado por estrés crónico, caracterizado por agotamiento y desmotivación.',
    },
    {
      termino: 'Carga mental',
      significado:
        'Esfuerzo cognitivo requerido para desempeñar tareas laborales complejas o con alta demanda de atención.',
    },
    {
      termino: 'Clima organizacional',
      significado:
        'Percepción colectiva del ambiente de trabajo, influida por relaciones, normas y estilos de liderazgo.',
    },
    {
      termino: 'Despersonalización',
      significado:
        'Actitud fría y distante hacia el trabajo o las personas, típica del síndrome de <em>burnout</em>.',
    },
    {
      termino: 'Estrés laboral',
      significado:
        'Respuesta emocional y física ante demandas laborales que exceden los recursos personales del trabajador.',
    },
    {
      termino: 'Evaluación psicosocial',
      significado:
        'Proceso para identificar factores de riesgo en el entorno laboral que afectan la salud mental.',
    },
    {
      termino: 'Factores psicosociales',
      significado:
        'Condiciones del entorno laboral que influyen en el bienestar emocional y mental del trabajador.',
    },
    {
      termino: '<em>Mindfulness</em>',
      significado:
        'Práctica de atención plena enfocada en el presente para reducir el estrés y mejorar el bienestar.',
    },
    {
      termino: 'Resiliencia organizacional',
      significado:
        'Capacidad de una organización para adaptarse, resistir y recuperarse frente a la adversidad.',
    },
    {
      termino: 'Salud mental',
      significado:
        'Estado de bienestar en el cual el individuo desarrolla sus capacidades y afronta el estrés normal.',
    },
    {
      termino: 'Síndrome de <em>burnout</em>',
      significado:
        'Trastorno ocupacional asociado al estrés crónico que deteriora la motivación y la productividad.',
    },
  ],
}
