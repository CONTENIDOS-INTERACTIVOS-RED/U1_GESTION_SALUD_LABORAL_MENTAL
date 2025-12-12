<template lang="pug">
.curso-main-container.pb-3
  BannerInterno(:subTitulo="'2. Análisis de necesidades y evaluación psicosocial.'")
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.overflow-hidden

    .row.mb-5
      .col-lg-4.order-lg-2.mb-3.mb-lg-0
        figure
          img(src="@/assets/curso/tema2/1.png", data-aos="zoom-in")
      .col-lg-8.order-lg-1
        p(data-aos="fade-left") La evaluación del riesgo psicosocial laboral es un componente esencial de la gestión moderna en Seguridad y Salud en el Trabajo (SST). Su finalidad principal es identificar, valorar y prevenir los factores presentes en el entorno laboral que puedan afectar la salud mental, el bienestar y el desempeño de los trabajadores.
    
        .bg-color-1.p-4(data-aos="fade-left")
          .row.align-items-start
            .col-lg-auto
              img(src="@/assets/curso/tema2/2.svg", style="max-width: 90px").mx-auto
            .col-lg
              p.mb-0 A diferencia de los riesgos físicos, los riesgos psicosociales son de naturaleza intangible, pero tienen un impacto directo en variables críticas como la productividad, el ausentismo, el clima laboral y la satisfacción del personal. Su adecuada gestión es, por tanto, indispensable para lograr organizaciones saludables y sostenibles.
    
    h2(data-aos="fade-left") Factores de riesgo psicosocial
    p.mb-5 Estos factores incluyen elementos como:

    .row.justify-content-center.align-items-stretch.mb-3
      .col-lg-4.mb-3.mb-lg-0
        .bg-color-5.p-3(data-aos="fade-left").h-100
          .row.align-items-center
            .col-lg-auto
              img(src="@/assets/curso/tema2/3.svg", style="max-width: 90px").mx-auto
            .col-lg
              h5.mb-2 01
              p.mb-0 Carga de trabajo excesiva

      .col-lg-4.mb-3.mb-lg-0
        .bg-color-5.p-3(data-aos="fade-left").h-100
          .row.align-items-center
            .col-lg-auto
              img(src="@/assets/curso/tema2/4.svg", style="max-width: 90px").mx-auto
            .col-lg
              h5.mb-2 02
              p.mb-0 Jornadas laborales extensas

      .col-lg-4.mb-3.mb-lg-0
        .bg-color-5.p-3(data-aos="fade-left").h-100
          .row.align-items-center
            .col-lg-auto
              img(src="@/assets/curso/tema2/5.svg", style="max-width: 90px").mx-auto
            .col-lg
              h5.mb-2 03
              p.mb-0 Ambigüedad o conflicto de rol
    
    .row.justify-content-center.align-items-stretch.mb-5
      .col-lg-4.mb-3.mb-lg-0
        .bg-color-5.p-3(data-aos="fade-left").h-100
          .row.align-items-center
            .col-lg-auto
              img(src="@/assets/curso/tema2/6.svg", style="max-width: 90px").mx-auto
            .col-lg
              h5.mb-2 04
              p.mb-0 Estilos de liderazgo inadecuado

      .col-lg-4.mb-3.mb-lg-0
        .bg-color-5.p-3(data-aos="fade-left").h-100
          .row.align-items-center
            .col-lg-auto
              img(src="@/assets/curso/tema2/7.svg", style="max-width: 90px").mx-auto
            .col-lg
              h5.mb-2 05
              p.mb-0 Falta de apoyo social

      .col-lg-4.mb-3.mb-lg-0
        .bg-color-5.p-3(data-aos="fade-left").h-100
          .row.align-items-center
            .col-lg-auto
              img(src="@/assets/curso/tema2/8.svg", style="max-width: 90px").mx-auto
            .col-lg
              h5.mb-2 06
              p.mb-0 Acoso laboral
    
    .bg-full-width.bg-color-3.mb-5
      .px-4.px-md-5.py-4.text-white
        p.mb-0 Cuando no se gestionan adecuadamente, estos elementos pueden desencadenar consecuencias como estrés crónico, síndrome de <em>burnout</em>, ansiedad, depresión, e incluso enfermedades de tipo cardiovascular, como lo confirman estudios internacionales (Leka & Jain, 2010).
    
    h2(data-aos="fade-left") Modelos teóricos de análisis
    p.mb-5 El concepto de riesgo psicosocial se apoya en diversos marcos teóricos que permiten comprender cómo interactúan las condiciones laborales con la salud del trabajador. Entre los más influyentes se encuentran:

    .titulo-figura.mb-4
      h5 Tabla 1.
      span Modelos teóricos de análisis
    .tabla-a.color-acento-botones.mb-5
      table
        thead
          tr
            th.bg-color-3.text-white Modelo
            th.bg-color-3.text-white Autores y año
            th.bg-color-3.text-white Enfoque principal
        tbody.bg-color-11
          tr
            td Demanda–Control
            td Karasek (1979)
            td Los riesgos aumentan cuando hay altas demandas y bajo control sobre el trabajo.
          tr
            td Esfuerzo–Recompensa
            td Siegrist (1996)
            td El estrés surge cuando hay desequilibrio entre el esfuerzo invertido y la recompensa recibida.
          tr
            td Demandas–Recursos
            td Bakker & Demerouti (2007)
            td Entornos con altas demandas y pocos recursos generan desgaste emocional.
    p.mb-5 Estos modelos coinciden en un punto esencial: los ambientes laborales con alta exigencia, bajo control, escasos recursos y poco reconocimiento tienden a generar efectos adversos en la salud psicológica.

    h2(data-aos="fade-left") Marco normativo colombiano
    p.mb-5 En Colombia, el Ministerio del Trabajo ha definido los factores psicosociales laborales como:

    .row.mb-5
      .col-lg-4.mb-3.mb-lg-0
        figure
          img(src="@/assets/curso/tema2/9.png", data-aos="zoom-in")
      .col-lg-8
        .bloque-texto-e.color-primario.p-4.bg-color-12(data-aos="fade-left")
          .bloque-texto-e__texto.mb-2
            i.fas.fa-quote-left
          h3.text-bold “Las condiciones del ambiente laboral que, dependiendo de su intensidad y duración, pueden influir negativamente sobre la salud mental y física del trabajador”
          span (Resolución 2404 de 2019).
        .bg-color-2.p-4(data-aos="fade-left")
          p.mb-0 Este concepto se integra dentro de una estrategia de evaluación periódica y preventiva orientada a proteger la salud de los trabajadores desde una perspectiva integral. Así, el análisis de necesidades psicosociales no solo es una obligación normativa, sino una práctica estratégica para la sostenibilidad organizacional.

    #t_2_1.titulo-segundo(data-aos="flip-up")
      h2 #[span 2.1] Herramientas de evaluación del riesgo psicosocial
    
    p.mb-5 La evaluación de los riesgos psicosociales requiere una combinación de herramientas cualitativas y cuantitativas que permitan comprender de forma profunda y contextualizada las condiciones laborales. Estas herramientas permiten identificar factores críticos, clasificar niveles de riesgo y fundamentar decisiones para el diseño de intervenciones preventivas y correctivas. A continuación, se presentan las principales herramientas empleadas:

    h2(data-aos="fade-left") A. Encuestas estandarizadas
    p.mb-5 Batería de instrumentos para la evaluación de factores de riesgo psicosocial (Colombia) En Colombia, la Resolución 2764 de 2022 establece esta batería como el instrumento oficial y obligatorio para empleadores y entidades contratantes. Fue desarrollada por el Ministerio de la Protección Social y la Universidad Javeriana, y se estructura en cuatro componentes:

    .bg-color-11.bg-full-width.p-4.px-md-5
      .row.justify-content-center.align-items-center
        .col-lg-12
          .row.justify-content-center.align-items-center
            .col-lg-8(data-aos="fade-left").mb-3.mb-lg-0
              ul.lista-ul--color
                li.mb-0.d-flex
                  i.far.fa-arrow-alt-circle-right
                  p.mb-0 <b>Intra-laboral</b>: evalúa demandas del trabajo, control, liderazgo y relaciones sociales, y recompensas.
                li.mb-0.d-flex
                  i.far.fa-arrow-alt-circle-right
                  p.mb-0 <b>Extra-laboral</b>: explora aspectos del entorno familiar, apoyo social y tiempo de descanso.
                li.mb-0.d-flex
                  i.far.fa-arrow-alt-circle-right
                  p.mb-0 <b>Estrés percibido</b>: mide la percepción individual del nivel de estrés.
                li.mb-0.d-flex
                  i.far.fa-arrow-alt-circle-right
                  p.mb-0 <b>Evaluación individual</b>: dirigida a trabajadores con antecedentes de enfermedad relacionada con factores psicosociales.
            .col-lg-4(data-aos="zoom-in")
              img.img-fluid(src='@/assets/curso/tema2/10.svg', style="max-width:486px", alt="" ).mx-auto.mx-lg-0.ms-lg-auto.mb-4.mb-lg-0
    
    .bg-color-13.mb-5
      .px-4.px-md-5.py-4
        p.mb-0 Estos instrumentos están validados psicométricamente y deben ser aplicados por psicólogos especialistas en SST. Los resultados permiten clasificar el riesgo en nivel bajo, medio o alto, y constituyen la base técnica para los programas de intervención organizacional.
    
    .row.mb-5
      .col-lg-4.mb-3.mb-lg-0
        figure
          img(src="@/assets/curso/tema2/11.png", data-aos="zoom-in")
      .col-lg-8
        h2(data-aos="fade-left") Otras herramientas estandarizadas internacionales
        p.mb-5 Aunque en Colombia se exige el uso de la batería nacional, en contextos internacionales y académicos se emplean otros instrumentos ampliamente reconocidos:
        .bg-color-7.p-4(data-aos="fade-left")
          ul.lista-ul--color.mb-0
            li.mb-0.d-flex
              i.far.fa-arrow-alt-circle-right
              p.mb-0 <em>Copenhagen Psychosocial Questionnaire</em> <b>(COPSOQ)</b>
            li.mb-0.d-flex
              i.far.fa-arrow-alt-circle-right
              p.mb-0 <em>Job Content Questionnaire</em> <b>(JCQ)</b>
            li.mb-0.d-flex
              i.far.fa-arrow-alt-circle-right
              p.mb-0 <em>Maslach <em>Burnout</em> Inventory</em> <b>(MBI)</b>
        .bg-color-4.p-4(data-aos="fade-left")
          p.mb-0 Estas herramientas permiten comparaciones intersectoriales o interculturales y son útiles en investigación aplicada o en entornos multinacionales.
    
    .bg-full-width.bg-color-8
      .px-4.px-md-5
        h2(data-aos="fade-left") B. Entrevistas semiestructuradas
        p.mb-5 Las entrevistas permiten obtener testimonios directos y percepciones detalladas que a menudo no emergen en los cuestionarios. Pueden realizarse con:

        .row.justify-content-center.align-items-stretch.mb-5
          .col-lg-4.mb-4(data-aos="zoom-in-up")
            .custom-image-card-2.h-100
              img.custom-image-card__image(src="@/assets/curso/tema2/12.png" alt="")
              .custom-image-card__text.p-4.text-center
                p.mb-0 Trabajadores individuales
          .col-lg-4.mb-4(data-aos="zoom-in-down")
            .custom-image-card-2.h-100
              img.custom-image-card__image(src="@/assets/curso/tema2/13.png" alt="")
              .custom-image-card__text.p-4.text-center
                p.mb-0 Grupos focales
          .col-lg-4.mb-4(data-aos="zoom-in-down")
            .custom-image-card-2.h-100
              img.custom-image-card__image(src="@/assets/curso/tema2/14.png" alt="")
              .custom-image-card__text.p-4.text-center
                p.mb-0 Representantes sindicales o comités paritarios
    
    p.mb-5 Se exploran temas como:

    .bg-color-1.bg-full-width.p-4.px-md-5.mb-5
      .row.justify-content-center.align-items-center
        .col-lg-12
          .row.justify-content-center.align-items-center
            .col-lg-8(data-aos="fade-left").mb-3.mb-lg-0
              ul.lista-ul--color
                li.mb-0.d-flex
                  i.far.fa-arrow-alt-circle-right
                  p.mb-0 Experiencias relacionadas con carga laboral
                li.mb-0.d-flex
                  i.far.fa-arrow-alt-circle-right
                  p.mb-0 Relaciones con supervisores
                li.mb-0.d-flex
                  i.far.fa-arrow-alt-circle-right
                  p.mb-0 Situaciones de acoso o discriminación
                li.mb-0.d-flex
                  i.far.fa-arrow-alt-circle-right
                  p.mb-0 Impacto del trabajo en la vida personal
              p Su valor radica en identificar problemas ocultos y validar los hallazgos cuantitativos. El éxito de esta técnica depende de la confidencialidad, la empatía y la formación técnica del entrevistador.
            .col-lg-4(data-aos="zoom-in")
              img.img-fluid(src='@/assets/curso/tema2/15.svg', style="max-width:486px", alt="" ).mx-auto.mx-lg-0.ms-lg-auto.mb-4.mb-lg-0
        
    h2(data-aos="fade-left") C. Observación directa
    p.mb-5 La observación del entorno laboral en tiempo real aporta una visión objetiva y contextual sobre dinámicas laborales. Se recolecta información mediante listas de chequeo estructuradas que abordan:

    .row.mb-5
      .col-lg-4.mb-3.mb-lg-0
        figure
          img(src="@/assets/curso/tema2/16.png", data-aos="zoom-in")
      .col-lg-8
        .bg-color-12.p-4(data-aos="fade-left")
          ul.lista-ul--color.mb-0
            li.mb-0.d-flex
              i.far.fa-arrow-alt-circle-right
              p.mb-0 Ritmo de trabajo
            li.mb-0.d-flex
              i.far.fa-arrow-alt-circle-right
              p.mb-0 Interacciones entre trabajadores
            li.mb-0.d-flex
              i.far.fa-arrow-alt-circle-right
              p.mb-0 Estilos de liderazgo
            li.mb-0.d-flex
              i.far.fa-arrow-alt-circle-right
              p.mb-0 Organización del espacio
            li.mb-0.d-flex
              i.far.fa-arrow-alt-circle-right
              p.mb-0 Pausas efectivas
        .bg-color-2.p-4(data-aos="fade-left")
          p.mb-0 Esta herramienta es crucial para confirmar resultados de encuestas y detectar riesgos invisibles, especialmente en ambientes donde el personal administrativo no tiene contacto constante con el equipo operativo.

          

    .bg-full-width.border-top.color-primario
      .p-4.p-md-5
        h2(data-aos="fade-left") MATERIAL COMPLEMENTARIO
        .row.material-complementario
          .col-12.col-md-6.col-lg-7
            p Los invitamos a explorar el material complementario de este curso, en esta sección encontrará recursos que le permitirán profundizar  y enriquecer su aprendizaje en los temas tratados en esta unidad.

            p.d-flex.my-4
              img.me-3(src='@/assets/componentes/link.svg' :style="{'max-width':'16px'}")
              a(href="https://www.ilo.org/global/publications/lang--es/index.htm " target="_blank" rel="noopener noreferrer") Organización Internacional del Trabajo (OIT). (2016). Factores psicosociales en el trabajo: Reconocimiento y control. Oficina Internacional del Trabajo. 

            p.d-flex.my-4
              img.me-3(src='@/assets/componentes/link.svg' :style="{'max-width':'16px'}")
              a(href="https://www.mintrabajo.gov.co " target="_blank" rel="noopener noreferrer") https://www.mintrabajo.gov.co 

            p.d-flex.my-4
              img.me-3(src='@/assets/template/icono-yt.svg' :style="{'max-width':'16px'}")
              a(href="https://www.youtube.com/watch?v=Kc5zl-9jldc " target="_blank" rel="noopener noreferrer") CPEM Oficial. (2022, 2 de abril). El Riesgo Psicosocial en el Trabajador de la Salud | MEDIOS CPEM [Vídeo]. YouTube. 



          .col-12.col-md-6.col-lg-3.offset-lg-1
            figure
              img(src='@/assets/componentes/material-complementario.svg', alt='')

</template>

<script>
export default {
  name: 'Tema2',
  mounted() {
    this.$nextTick(() => {
      this.$aosRefresh()
    })
  },
}
</script>

<style lang="sass"></style>
