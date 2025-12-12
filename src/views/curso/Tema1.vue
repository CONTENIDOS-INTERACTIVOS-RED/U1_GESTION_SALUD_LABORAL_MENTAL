<template lang="pug">
.curso-main-container.pb-3
  BannerInterno(:subTitulo="'1. Salud mental y bienestar integral en el ámbito laboral'")
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.overflow-hidden

    .bg-color-3.mb-5(data-aos="fade-up")
      .row.justify-content-center.align-items-center
        .col-lg-auto.order-2
          figure
            img(src='@/assets/curso/tema1/1.png', alt='')
        .col-lg.order-1.mb-3.mb-lg-0
          .p-4.text-white
            p.mb-0(data-aos="fade-up") En la actualidad, el trabajo ha dejado de ser únicamente un medio para la subsistencia y se ha convertido en un espacio central en la vida de las personas, influyendo en múltiples aspectos de su existencia cotidiana. La manera en que las personas experimentan su entorno laboral puede afectar profundamente su identidad, autoestima, relaciones sociales y, en última instancia, su calidad de vida. Por ello, el entorno laboral desempeña un papel crucial en la salud mental de los trabajadores, influyendo directa y significativamente en su bienestar general.
    
    .row.mb-5
      .col-lg-4.mb-3.mb-lg-0
        figure
          img(src="@/assets/curso/tema1/2.png", data-aos="zoom-in")
      .col-lg-8
        .bg-color-4.p-4(data-aos="fade-left").mb-5
          .row.align-items-start
            .col-lg-auto
              img(src="@/assets/curso/tema1/3.svg", style="max-width: 90px").mx-auto
            .col-lg
              p.mb-0 Un ambiente laboral saludable no solo fomenta la productividad y el compromiso, sino que también contribuye a prevenir el desarrollo de trastornos mentales como la ansiedad, la depresión o el agotamiento laboral, conocido como <em>burn-out</em>. A medida que las organizaciones se enfrentan a cambios acelerados —como la digitalización, la globalización y las demandas de flexibilidad—, estas transformaciones generan nuevas formas de estrés y presión sobre los empleados. Cargas laborales crecientes, competitividad feroz, incertidumbre laboral y necesidad constante de adaptación son factores que pueden deteriorar la salud mental.
        p(data-aos="fade-left") En este contexto, la atención a la salud mental en el ámbito laboral se vuelve más que una prioridad: es una necesidad imperante. La implementación de políticas y programas que promuevan el bienestar psicológico, junto con la creación de entornos laborales inclusivos y de apoyo, es fundamental para garantizar que los empleados desempeñen sus funciones de forma saludable y sostenible.
    
    p.mb-5 La <b>Organización Mundial de la Salud (OMS)</b> define la salud mental como:

    .row.mb-5.align-items-center
      .col-lg-3.order-lg-2.mb-3.mb-lg-0
        figure
          img(src="@/assets/curso/tema1/4.png", data-aos="zoom-in")
      .col-lg-9.order-lg-1
        .bloque-texto-e.color-primario.p-5.bg-color-2(data-aos="fade-left")
          .bloque-texto-e__texto.mb-2
            i.fas.fa-quote-left
          h3.text-bold Un estado de bienestar en el cual el individuo desarrolla sus capacidades y puede afrontar las tensiones normales de la vida, trabajar de forma productiva y contribuir a su comunidad
          span (OMS, 2022).
    
    p.mb-5 Esta definición subraya la importancia de que los espacios laborales no solo no perjudiquen, sino que promuevan activamente el bienestar psicológico. Las organizaciones tienen la responsabilidad de crear condiciones que fomenten la resiliencia, la empatía y la colaboración, así como ofrecer recursos y apoyo para gestionar el estrés cotidiano. Un enfoque integral hacia la salud mental implica tanto la implementación de políticas preventivas como la promoción de una cultura organizacional que valore y priorice el bienestar emocional. Esto abarca:

    .bg-full-width.bg-fondo-1.mb-5
      .p-4.p-md-5
        .row.justify-content-center.align-items-center
          .col-lg-8
            ImagenInfografica.color-secundario
              template(v-slot:imagen)
                figure
                  img(src='@/assets/curso/tema1/5.svg', alt='', style="max-width: 1106px;").mx-auto
    
              .bg-color-white.box-shadow.p-3(x="3.7%" y="16.7%" numero="+")
                h5 Sensibilización y formación de líderes y empleados
                p Mayor comprensión y reducción del estigma sobre salud mental
    
              .bg-color-white.box-shadow.p-3(x="20.5%" y="84%" numero="+")
                h5 Flexibilización de horarios y condiciones laborales
                p Mejora en el equilibrio vida-trabajo y reducción del estrés
    
              .bg-color-white.box-shadow.p-3(x="41.5%" y="6%" numero="+")
                h5 Acceso a servicios de apoyo psicológico
                p Atención oportuna de síntomas y prevención de trastornos mentales
    
              .bg-color-white.box-shadow.p-3(x="51.5%" y="94%" numero="+")
                h5 Promoción de espacios de diálogo abierto sobre salud mental
                p Cultura de confianza y apoyo mutuo
    
              .bg-color-white.box-shadow.p-3(x="71%" y="12%" numero="+")
                h5 Fomento de la empatía, resiliencia y colaboración
                p Fortalecimiento de relaciones laborales y cohesión del equipo
    
    .row.mb-5
      .col-lg-4.mb-3.mb-lg-0
        figure
          img(src="@/assets/curso/tema1/6.png", data-aos="zoom-in")
      .col-lg-8
        p(data-aos="fade-left") Reconocer la importancia del bienestar psicológico no solo mejora la satisfacción y el compromiso de los empleados, sino que también impacta positivamente en los resultados organizacionales, reduciendo tasas de rotación, ausentismo y mejorando la productividad general.
    
        .bg-color-1.p-4(data-aos="fade-left")
          .row.align-items-start
            .col-lg-auto
              img(src="@/assets/curso/tema1/7.svg", style="max-width: 90px").mx-auto
            .col-lg
              p.mb-0 En conclusión, en un mundo laboral cada vez más dinámico y desafiante, es crucial que las organizaciones adopten un enfoque proactivo y holístico para cuidar la salud mental de sus trabajadores. Solo mediante la construcción de entornos laborales emocionalmente seguros y saludables se podrá contribuir al desarrollo integral de las personas y al éxito sostenido de las organizaciones.
    

    #t_1_1.titulo-segundo(data-aos="flip-up")
      h2 #[span 1.1] Conceptos fundamentales de salud mental laboral
    
    p.mb-5 El entorno laboral puede ser tanto una fuente de bienestar como de malestar psicológico. Factores de riesgo psicosocial como la sobrecarga laboral, la ambigüedad de roles, la escasa participación en la toma de decisiones, el acoso laboral, la falta de apoyo social y la inestabilidad contractual (Gil-Monte, 2016) están estrechamente vinculados con consecuencias graves como el estrés crónico, el agotamiento emocional (<em>burnout</em>), la ansiedad y la depresión.

    .row.mb-5
      .col-lg-4.mb-3.mb-lg-0
        .bg-color-4.tarjeta.p-4.h-100(data-aos="fade-left")
          p(data-aos="fade-left").mb-0 Uno de los problemas más reportados a nivel mundial es el estrés laboral, definido por el Instituto Nacional para la Seguridad y Salud Ocupacional (NIOSH, 1999) como una “reacción física y emocional nociva que ocurre cuando los requerimientos del trabajo no se ajustan a las capacidades, recursos o necesidades del trabajador”. Según la Encuesta Europea de Condiciones de Trabajo (Eurofound, 2021), más del 25% de los trabajadores reportan que el trabajo afecta negativamente su salud mental.
      .col-lg-4.mb-3.mb-lg-0
        figure
          img(src="@/assets/curso/tema1/8.png" data-aos="zoom-in")
      .col-lg-4.mb-3.mb-lg-0
        .bg-color-2.tarjeta.p-4.h-100(data-aos="fade-left")
          p(data-aos="fade-left").mb-0 En relación con ello, el síndrome de <em>burnout</em>, reconocido por la OMS en la Clasificación Internacional de Enfermedades (CIE-11) como un fenómeno ocupacional, se manifiesta a través del agotamiento emocional, la despersonalización y la baja realización personal (Maslach & Leiter, 2016). Este síndrome no solo afecta la salud del trabajador, sino también disminuye la productividad y deteriora el clima organizacional.
    
    .bg-full-width.bg-color-3.mb-5
      .px-4.px-md-5.py-4
        .row.align-items-center
          .col-lg-auto
            img(src="@/assets/curso/tema1/9.svg", style="max-width: 90px").mx-auto
          .col-lg.text-white
            p.mb-0 La salud mental en el trabajo constituye un componente esencial del bienestar organizacional y de la productividad empresarial. La Organización Internacional del Trabajo (OIT) advierte que una mala salud mental en el entorno laboral genera pérdidas significativas: cada año se pierden cerca de 12.000 millones de días laborales en el mundo debido a depresión y ansiedad.
    
    .row.mb-5
      .col-lg-4.order-lg-2.mb-3.mb-lg-0
        figure
          img(src="@/assets/curso/tema1/10.png", data-aos="zoom-in")
      .col-lg-8.order-lg-1   
        p(data-aos="fade-left") En Colombia, esta situación es especialmente preocupante. Encuestas nacionales de 2007 y 2013 revelaron que “dos de cada tres trabajadores manifestaron estar expuestos a factores psicosociales durante la última jornada laboral completa y entre un 20% y 33% sintieron altos niveles de estrés”. Esta realidad ha impulsado el desarrollo de un marco normativo robusto: la Ley 1616 de 2013 establece que las Administradoras de Riesgos Laborales (ARL) deben promover la salud mental y monitorear la exposición a factores de riesgo psicosocial en el marco del Sistema de Gestión de la Seguridad y Salud en el Trabajo (SG-SST). Asimismo, la Resolución 2646 de 2008 define las responsabilidades para identificar, evaluar e intervenir dichos factores, estableciendo el uso de instrumentos validados en el país.
        .bg-color-1.py-5.px-4(data-aos="fade-left")
          p.mb-0 Cabe señalar que la salud mental en el contexto laboral no se limita a la ausencia de trastornos. Según la OMS, implica “un estado de bienestar mental que permite a las personas hacer frente a los momentos de estrés de la vida, desarrollar todas sus habilidades, poder aprender y trabajar adecuadamente y contribuir a la mejora de su comunidad”. En el entorno laboral, esto se traduce en trabajadores que actúan con autonomía, creatividad y motivación. Un ambiente favorable favorece la autorrealización y la satisfacción personal, mientras que uno adverso puede generar trastornos psicológicos.
    
    .row.mb-5
      .col-lg-3.mb-3.mb-lg-0
        figure
          img(src="@/assets/curso/tema1/11.png", data-aos="zoom-in")
      .col-lg-9
        h2(data-aos="fade-left") Factores psicosociales laborales
        p Los factores psicosociales son elementos del diseño, la organización y la gestión del trabajo que influyen en la salud mental del trabajador. El Comité Mixto OIT/OMS los define como:
        .bloque-texto-e.color-primario.p-4.bg-color-2(data-aos="fade-left").mb-3
          .bloque-texto-e__texto.mb-2
            i.fas.fa-quote-left
          h3.text-bold “Interacciones entre, por una parte, el trabajo, el medio ambiente y las condiciones de organización, y por otra, las capacidades del trabajador, sus necesidades, su cultura y su situación personal fuera del trabajo, todo lo cual… puede influir en la salud, el rendimiento y la satisfacción en el trabajo”.
        p Estos factores comprenden tanto las exigencias como los recursos del entorno laboral. A continuación, se presenta un resumen comparativo:
    
    .row.justify-content-center.align-items-stretch.mb-3
      .col-lg-4.mb-3.mb-lg-0
        .bg-color-5.p-3(data-aos="fade-left").h-100
          .row.align-items-center
            .col-lg-auto
              img(src="@/assets/curso/tema1/12.svg", style="max-width: 90px").mx-auto
            .col-lg
              h5.mb-2 Exigencias de la tarea
              p.mb-0 Alta carga mental, ritmo acelerado, demandas emocionales intensas

      .col-lg-4.mb-3.mb-lg-0
        .bg-color-5.p-3(data-aos="fade-left").h-100
          .row.align-items-center
            .col-lg-auto
              img(src="@/assets/curso/tema1/13.svg", style="max-width: 90px").mx-auto
            .col-lg
              h5.mb-2 Condiciones organizativas
              p.mb-0 Falta de control, escasa participación, relaciones laborales tensas

      .col-lg-4.mb-3.mb-lg-0
        .bg-color-5.p-3(data-aos="fade-left").h-100
          .row.align-items-center
            .col-lg-auto
              img(src="@/assets/curso/tema1/14.svg", style="max-width: 90px").mx-auto
            .col-lg
              h5.mb-2 Apoyo social
              p.mb-0 Aislamiento, falta de respaldo por parte de superiores o compañeros
    
    .row.justify-content-center.align-items-stretch.mb-5
      .col-lg-4.mb-3.mb-lg-0
        .bg-color-5.p-3(data-aos="fade-left").h-100
          .row.align-items-center
            .col-lg-auto
              img(src="@/assets/curso/tema1/15.svg", style="max-width: 90px").mx-auto
            .col-lg
              h5.mb-2 Balance trabajo–vida personal
              p.mb-0 Jornadas extensas, dificultad para desconectarse del trabajo

      .col-lg-4.mb-3.mb-lg-0
        .bg-color-5.p-3(data-aos="fade-left").h-100
          .row.align-items-center
            .col-lg-auto
              img(src="@/assets/curso/tema1/16.svg", style="max-width: 90px").mx-auto
            .col-lg
              h5.mb-2 Inseguridad contractual o precariedad
              p.mb-0 Estrés por estabilidad laboral, temor al despido

      .col-lg-4.mb-3.mb-lg-0
        .bg-color-5.p-3(data-aos="fade-left").h-100
          .row.align-items-center
            .col-lg-auto
              img(src="@/assets/curso/tema1/17.svg", style="max-width: 90px").mx-auto
            .col-lg
              h5.mb-2 Consecuencias asociadas
              p.mb-0 Estrés crónico, <em>burnout</em>, ansiedad, depresión, disminución de productividad y absentismo

    #t_1_2.titulo-segundo(data-aos="flip-up")
      h2 #[span 1.2] Factores y dinámicas clave en la salud mental laboral
    
    p En el marco de la salud mental laboral, es fundamental comprender fenómenos que inciden directamente en el bienestar del trabajador y en el funcionamiento organizacional. A continuación se describen los más relevantes:
    h2(data-aos="fade-left") Estrés laboral
    p El estrés laboral es una reacción del individuo frente a demandas o presiones del entorno profesional que superan su capacidad de afrontamiento. La Organización Mundial de la Salud (OMS) lo define como “la reacción que puede tener el individuo ante exigencias y presiones laborales que no se ajustan a sus conocimientos y capacidades”.
    p.mb-5 Un cierto nivel de estrés puede ser motivador; sin embargo, cuando se vuelve crónico, sus consecuencias son perjudiciales. Se manifiesta a través de:

    .bg-color-6.bg-full-width.p-4.px-md-5.mb-5
      .row.justify-content-center.align-items-center
        .col-lg-12
          .row.justify-content-center.align-items-center
            .col-lg-8(data-aos="fade-left").mb-3.mb-lg-0
              ul.lista-ul--color
                li.mb-0.d-flex
                  i.far.fa-arrow-alt-circle-right
                  p.mb-0 <b>Síntomas emocionales</b>: angustia, irritabilidad.
                li.mb-0.d-flex
                  i.far.fa-arrow-alt-circle-right
                  p.mb-0 <b>Síntomas cognitivos</b>: dificultad para concentrarse, indecisión.
                li.mb-0.d-flex
                  i.far.fa-arrow-alt-circle-right
                  p.mb-0 <b>Síntomas físicos</b>: fatiga, problemas de sueño, dolores musculares.
              p A largo plazo, puede derivar en trastornos cardiovasculares, hipertensión y alteraciones del sueño, además de afectar el desempeño organizacional (mayor ausentismo, rotación, accidentes laborales y menor productividad). Por ello, su prevención y manejo es clave en la salud ocupacional.
            .col-lg-4(data-aos="zoom-in")
              img.img-fluid(src='@/assets/curso/tema1/18.svg', style="max-width:486px", alt="" ).mx-auto.mx-lg-0.ms-lg-auto.mb-4.mb-lg-0
    
    .row.mb-5
      .col-lg-4.mb-3.mb-lg-0
        figure
          img(src="@/assets/curso/tema1/19.png", data-aos="zoom-in")
      .col-lg-8
        h2(data-aos="fade-left") Síndrome de <em>burnout</em>
        p El síndrome de <em>burnout</em> representa una forma severa de estrés laboral crónico. En Colombia, es reconocido como enfermedad laboral por el Decreto 1477 de 2014. Se caracteriza por tres dimensiones principales:
        .bg-color-7.p-4(data-aos="fade-left")
          ul.lista-ul--color.mb-0
            li.mb-0.d-flex
              i.far.fa-arrow-alt-circle-right
              p.mb-0 <b>Agotamiento emocional</b>: sensación de no poder dar más de sí.
            li.mb-0.d-flex
              i.far.fa-arrow-alt-circle-right
              p.mb-0 <b>Despersonalización</b>: actitud fría o cínica hacia el trabajo o las personas.
            li.mb-0.d-flex
              i.far.fa-arrow-alt-circle-right
              p.mb-0 <b>Baja realización personal</b>: sentimiento de ineficacia y frustración profesional.
        .bg-color-4.p-5(data-aos="fade-left")
          p.mb-0 Afecta tanto al trabajador (fatiga, baja autoestima) como a la organización (disminución de calidad, productividad, compromiso). Entre sus principales factores de riesgo se encuentran la alta carga emocional, la ambigüedad de roles y la falta de apoyo social.

    .bg-full-width.bg-color-8
      .px-4.px-md-5
        h2(data-aos="fade-left") Acoso laboral <em>mobbing</em>
        p.mb-5 El acoso laboral, también conocido como <em>mobbing</em>, constituye una forma de violencia psicológica sistemática. Según la Ley 1010 de 2006, se trata de “toda conducta persistente y demostrable” que busca infundir miedo, intimidación, angustia o desmotivación, o inducir la renuncia de un trabajador. Puede manifestarse mediante:

        .row.justify-content-center.align-items-stretch.mb-5
          .col-lg-3.mb-4(data-aos="zoom-in-up")
            .custom-image-card-2.h-100
              img.custom-image-card__image(src="@/assets/curso/tema1/20.png" alt="")
              .custom-image-card__text.p-4.text-center
                p.mb-0 Maltrato verbal.
          .col-lg-3.mb-4(data-aos="zoom-in-down")
            .custom-image-card-2.h-100
              img.custom-image-card__image(src="@/assets/curso/tema1/21.png" alt="")
              .custom-image-card__text.p-4.text-center
                p.mb-0 Discriminación.
          .col-lg-3.mb-4(data-aos="zoom-in-down")
            .custom-image-card-2.h-100
              img.custom-image-card__image(src="@/assets/curso/tema1/22.png" alt="")
              .custom-image-card__text.p-4.text-center
                p.mb-0 Hostigamiento o persecución con cargas excesivas.
          .col-lg-3.mb-4(data-aos="zoom-in-down")
            .custom-image-card-2.h-100
              img.custom-image-card__image(src="@/assets/curso/tema1/23.png" alt="")
              .custom-image-card__text.p-4.text-center
                p.mb-0 Aislamiento deliberado.
    
    .bg-full-width.bg-color-3.mb-5
      .px-4.px-md-5.py-4
        .row.align-items-center
          .col-lg-auto
            img(src="@/assets/curso/tema1/24.svg", style="max-width: 90px").mx-auto
          .col-lg.text-white
            p.mb-0 Este tipo de violencia deteriora la salud mental de la víctima (ansiedad, depresión, baja autoestima) y daña el clima organizacional. La normativa laboral exige su prevención, sanción y reparación, garantizando un ambiente laboral digno.
    
    .row.mb-5
      .col-lg-4.mb-3.mb-lg-0.order-lg-2
        figure
          img(src="@/assets/curso/tema1/25.png", data-aos="zoom-in")
      .col-lg-8.order-lg-1
        h2(data-aos="fade-left") Carga mental
        p La carga mental de trabajo se refiere al esfuerzo cognitivo que requieren las tareas laborales. Es el nivel de actividad mental necesario para procesar información, razonar y tomar decisiones en condiciones de presión o límite de tiempo. Cuando las exigencias cognitivas superan la capacidad del trabajador, puede producirse:
        .bg-color-9.p-4(data-aos="fade-left")
          ul.lista-ul--color.mb-0
            li.mb-0.d-flex
              i.far.fa-arrow-alt-circle-right
              p.mb-0 Fatiga mental.
            li.mb-0.d-flex
              i.far.fa-arrow-alt-circle-right
              p.mb-0 Errores frecuentes.
            li.mb-0.d-flex
              i.far.fa-arrow-alt-circle-right
              p.mb-0 Estrés sostenido.
        .bg-color-10.p-4(data-aos="fade-left")
          p.mb-0 Esta sobrecarga afecta tanto el rendimiento como la salud. Por ello, debe ser evaluada como parte de los riesgos psicosociales, y compensada con recursos adecuados: formación, herramientas tecnológicas y pausas programadas.
    
    h2(data-aos="fade-left") Resiliencia organizacional
    p La resiliencia organizacional es la capacidad de una empresa para anticiparse, adaptarse y recuperarse ante situaciones adversas, manteniendo su misión fundamental. Según estándares internacionales, implica: “Anticiparse, prepararse, responder y adaptarse al cambio exponencial y a interrupciones repentinas para sobrevivir y prosperar”.
    p.mb-5 En la práctica, esto se traduce en:

    .bg-color-2.bg-full-width.p-4.px-md-5.mb-5
      .row.justify-content-center.align-items-center
        .col-lg-12
          .row.justify-content-center.align-items-center
            .col-lg-8(data-aos="fade-left").mb-3.mb-lg-0.order-lg-2
              ul.lista-ul--color
                li.mb-0.d-flex
                  i.far.fa-arrow-alt-circle-right
                  p.mb-0 Cultivar culturas inclusivas y de apoyo.
                li.mb-0.d-flex
                  i.far.fa-arrow-alt-circle-right
                  p.mb-0 Formar en manejo del estrés y liderazgo empático.
                li.mb-0.d-flex
                  i.far.fa-arrow-alt-circle-right
                  p.mb-0 Fomentar el aprendizaje continuo.
              p Una organización resiliente mitiga los efectos negativos del estrés, facilita la recuperación de los equipos tras crisis y convierte los desafíos en oportunidades de innovación y crecimiento.
            .col-lg-4(data-aos="zoom-in").order-lg-1
              img.img-fluid(src='@/assets/curso/tema1/26.svg', style="max-width:486px", alt="" ).mx-auto.mx-lg-0.ms-lg-auto.mb-4.mb-lg-0
    
    #t_1_3.titulo-segundo(data-aos="flip-up")
      h2 #[span 1.3] Contexto colombiano y gestión del bienestar
    
    .row.mb-5
      .col-lg-4.order-lg-2.mb-3.mb-lg-0
        figure
          img(src="@/assets/curso/tema1/27.png", data-aos="zoom-in")
      .col-lg-8.order-lg-1   
        p(data-aos="fade-left") En Colombia, el creciente enfoque en la salud mental laboral ha impulsado investigaciones, regulaciones y acciones organizacionales más rigurosas. Estudios recientes, como el de Cantillo (2025), revelan que aproximadamente el 15% de los adultos trabajadores colombianos padece algún trastorno mental, lo que afecta directamente la productividad del país. Entre los principales factores identificados están el estrés crónico, la sobrecarga laboral y la falta de apoyo organizacional. La pandemia de COVID-19 exacerbó esta situación: la OMS estimó un incremento del 25% en los casos de ansiedad y depresión a nivel mundial, evidenciando las limitaciones en la atención en salud mental.
        .bg-color-4.py-5.px-4(data-aos="fade-left")
          p.mb-0 Frente a esta realidad, las organizaciones deben asumir un rol activo mediante una gestión integral de los riesgos psicosociales. El Ministerio del Trabajo, en respuesta, ha actualizado el marco normativo. La Resolución 2764 de 2022 incorpora herramientas obligatorias como la Batería de Evaluación Psicosocial (desarrollada junto con la Universidad Javeriana), además de guías técnicas para la promoción, prevención e intervención. Estas herramientas exigen la medición periódica de factores como la carga de trabajo, el apoyo social y la autonomía. Su aplicación, al menos anualmente o ante cambios organizacionales, es de carácter legal.
    
    p.mb-5 En paralelo, muchas empresas han comenzado a implementar programas de bienestar y resiliencia, buscando no solo cumplir con la norma, sino transformar sus culturas laborales. Las empresas saludables fomentan prácticas como:

    .row.justify-content-center.align-items-stretch.mb-5
      .col-lg-3.mb-3.mb-lg-0
        .bg-color-5.p-2(data-aos="fade-left").h-100
          .row.align-items-center
            .col-lg-auto
              img(src="@/assets/curso/tema1/28.svg", style="max-width: 90px").mx-auto
            .col-lg
              h5.mb-2 01
              p.mb-0 Soporte psicológico (asesorías, terapias).

      .col-lg-3.mb-3.mb-lg-0
        .bg-color-5.p-2(data-aos="fade-left").h-100
          .row.align-items-center
            .col-lg-auto
              img(src="@/assets/curso/tema1/29.svg", style="max-width: 90px").mx-auto
            .col-lg
              h5.mb-2 02
              p.mb-0 Conciliación trabajo - vida (horarios flexibles, licencias).

      .col-lg-3.mb-3.mb-lg-0
        .bg-color-5.p-2(data-aos="fade-left").h-100
          .row.align-items-center
            .col-lg-auto
              img(src="@/assets/curso/tema1/30.svg", style="max-width: 90px").mx-auto
            .col-lg
              h5.mb-2 03
              p.mb-0 Liderazgo empático y cercano.
      .col-lg-3.mb-3.mb-lg-0
        .bg-color-5.p-2(data-aos="fade-left").h-100
          .row.align-items-center
            .col-lg-auto
              img(src="@/assets/curso/tema1/31.svg", style="max-width: 90px").mx-auto
            .col-lg
              h5.mb-2 04
              p.mb-0 Ambientes laborales respetuosos y participativos.

    .row.mb-5
      .col-lg-4.mb-3.mb-lg-0
        figure
          img(src="@/assets/curso/tema1/32.png", data-aos="zoom-in")
      .col-lg-8
        p(data-aos="fade-left") Estos esfuerzos generan beneficios concretos: trabajadores más comprometidos, menor rotación, aumento de la productividad y mejor clima organizacional. Así, el enfoque nacional ha transitado hacia la prevención proactiva, promoviendo la detección temprana de factores como el estrés, el acoso, la carga mental y apostando por la resiliencia organizacional como eje clave del bienestar.
    
        .bg-color-1.p-4(data-aos="fade-left").mb-5
          .row.align-items-start
            .col-lg-auto
              img(src="@/assets/curso/tema1/33.svg", style="max-width: 90px").mx-auto
            .col-lg
              p.mb-0 El abordaje de la salud mental laboral en Colombia debe ser sistémico e integrar conceptos fundamentales como riesgo psicosocial, estrés, <em>burnout</em>, acoso laboral, carga mental y resiliencia organizacional en las políticas y prácticas internas de las empresas. El marco normativo vigente proporciona las bases legales necesarias, pero la efectividad real radica en la implementación activa de políticas de prevención y promoción: formación continua, cultura organizacional positiva, apoyo psicosocial permanente y liderazgo comprometido.
        p Invertir en salud mental laboral no debe entenderse como un gasto, sino como una estrategia clave para la sostenibilidad empresarial y el bienestar integral del trabajador colombiano.
        p La normativa y estrategias clave en salud mental laboral en Colombia es: 

    .bg-full-width.bg-fondo-slider.mb-5
      .p-4.p-md-5
        SlyderA(tipo="b").bg-white
          .row.align-items-center.p-4.p-md-5
            .col-lg-5.order-2
              figure
                img(src="@/assets/curso/tema1/34.png")
            .col-lg-7.order-1.mb-3.mb-lg-0
              h5 Ley 1616 de 2013
              p Promoción de la salud mental como derecho fundamental. Impulsa acciones integradas en el SG-SST.
          .row.align-items-center.p-4.p-md-5
            .col-lg-5.order-2
              figure
                img(src="@/assets/curso/tema1/35.png")
            .col-lg-7.order-1.mb-3.mb-lg-0
              h5 Resolución 2646 de 2008
              p Establece la evaluación, prevención e intervención de factores psicosociales laborales.
          .row.align-items-center.p-4.p-md-5
            .col-lg-5.order-2
              figure
                img(src="@/assets/curso/tema1/36.png")
            .col-lg-7.order-1.mb-3.mb-lg-0
              h5 Resolución 2764 de 2022
              p Introduce la Batería Psicosocial y guías técnicas de intervención. Medición periódica obligatoria.
          .row.align-items-center.p-4.p-md-5
            .col-lg-5.order-2
              figure
                img(src="@/assets/curso/tema1/37.png")
            .col-lg-7.order-1.mb-3.mb-lg-0
              h5 Ley 2460 de 2025
              p Refuerza las responsabilidades empresariales frente a los riesgos psicosociales.
          .row.align-items-center.p-4.p-md-5
            .col-lg-5.order-2
              figure
                img(src="@/assets/curso/tema1/38.png")
            .col-lg-7.order-1.mb-3.mb-lg-0
              h5 Batería de evaluación psicosocial
              p Instrumento obligatorio validado en Colombia para evaluar factores como carga mental y apoyo social.
          .row.align-items-center.p-4.p-md-5
            .col-lg-5.order-2
              figure
                img(src="@/assets/curso/tema1/39.png")
            .col-lg-7.order-1.mb-3.mb-lg-0
              h5 Programas de bienestar y resiliencia organizacional
              p Promoción de soporte psicológico, conciliación vida-trabajo, liderazgo empático y cultura positiva.


    .bg-full-width.border-top.color-primario
      .p-4.p-md-5
        h2(data-aos="fade-left") MATERIAL COMPLEMENTARIO
        .row.material-complementario
          .col-12.col-md-6.col-lg-7
            p Los invitamos a explorar el material complementario de este curso, en esta sección encontrará recursos que le permitirán profundizar  y enriquecer su aprendizaje en los temas tratados en esta unidad.

            p.d-flex.my-4
              img.me-3(src='@/assets/componentes/link.svg' :style="{'max-width':'16px'}")
              a(href="https://www.paho.org/es " target="_blank" rel="noopener noreferrer") Panamerican Health Organization – World Health Organization. (2022, 28 de septiembre). La OMS y la OIT piden nuevas medidas para abordar los problemas de salud mental en el trabajo. 

            p.d-flex.my-4
              img.me-3(src='@/assets/componentes/link.svg' :style="{'max-width':'16px'}")
              a(href="https://www.unisabana.edu.co/noticias/opinion/salud-mental-en-el-trabajo-un-camino-hacia-el-bienestar " target="_blank" rel="noopener noreferrer") Padilla de la Ossa, L. (2023, 7 de diciembre). Salud mental en el trabajo: un camino hacia el bienestar. Universidad de la Sabana.  

 
            p.d-flex.my-4
              img.me-3(src='@/assets/componentes/link.svg' :style="{'max-width':'16px'}")
              a(href="https://www.ilo.org " target="_blank" rel="noopener noreferrer") https://www.ilo.org 
          

    

            p.d-flex.my-4
              img.me-3(src='@/assets/template/icono-yt.svg' :style="{'max-width':'16px'}")
              a(href="https://www.youtube.com/watch?v=FAQFliHxDlo" target="_blank" rel="noopener noreferrer") Sinapsis EMP. (2022, 28 de julio). ¿Qué es el Síndrome de <em>burnout</em>? [Vídeo]. YouTube.  

          .col-12.col-md-6.col-lg-3.offset-lg-1
            figure
              img(src='@/assets/componentes/material-complementario.svg', alt='')

</template>

<script>
export default {
  name: 'Tema1',
  data: () => ({}),

  mounted() {
    this.$nextTick(() => {
      this.$aosRefresh()
    })
  },
}
</script>

<style lang="sass"></style>
