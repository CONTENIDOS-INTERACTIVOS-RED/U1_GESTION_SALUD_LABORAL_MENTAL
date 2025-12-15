<template lang="pug">
.curso-main-container.pb-3
  BannerInterno(:subTitulo="'3. Diseño de estrategias de promoción del bienestar '")
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.overflow-hidden

    .bg-color-2.p-4.px-md-5.mb-5
      .row.justify-content-center.align-items-center
        .col-lg-12
          .row.justify-content-center.align-items-center
            .col-lg-9(data-aos="fade-left").mb-3.mb-lg-0
              p En el contexto laboral contemporáneo, la promoción del bienestar se ha consolidado como un componente estratégico esencial para enfrentar los desafíos de un entorno caracterizado por la digitalización, competitividad, transformación organizacional y exigencias crecientes. El bienestar laboral ya no se limita a la prevención de enfermedades, sino que abarca el desarrollo de condiciones que favorezcan la satisfacción, el equilibrio emocional y el desempeño saludable del trabajador.
              p.mb-0 Un diseño efectivo de estrategias de bienestar debe ser holístico, integrador y participativo, abordando factores individuales, grupales y organizacionales. Esto incluye desde programas de <em>mindfulness</em>, hasta políticas de conciliación vida-trabajo e intervenciones psicológicas.
            .col-lg-3(data-aos="zoom-in")
              img.img-fluid(src='@/assets/curso/tema3/1.svg', style="max-width:486px", alt="" ).mx-auto.mx-lg-0.ms-lg-auto.mb-4.mb-lg-0
    
    h2(data-aos="fade-left") Modelos teóricos del bienestar laboral
    p.mb-5 Las estrategias de promoción del bienestar se fundamentan en diversos modelos teóricos, los cuales permiten comprender cómo se construye el bienestar desde múltiples dimensiones:

    .titulo-figura.mb-4
      h5 Tabla 2.
      span Modelos teóricos del bienestar laboral
    .tabla-a.color-acento-botones.mb-5
      table
        thead
          tr
            th.bg-color-3.text-white Modelo
            th.bg-color-3.text-white Autores
            th.bg-color-3.text-white Principales componentes
        tbody.bg-color-11
          tr
            td Bienestar subjetivo
            td Diener (1984)
            td Satisfacción con la vida, emociones positivas, ausencia de emociones negativas.
          tr
            td Modelo PERMA
            td Seligman (2011)
            td Emociones positivas, compromiso, relaciones, sentido de propósito, logros.
          tr
            td Demandas–Recursos Laborales (JD-R)
            td Bakker & Demerouti (2007)
            td Equilibrio entre demandas laborales (estrés) y recursos (apoyo, autonomía, desarrollo).


    h2(data-aos="fade-left") Estrategias para la promoción del bienestar
    p.mb-5 A continuación, se presentan cuatro estrategias clave de promoción del bienestar, organizadas en una tabla comparativa. Cada una responde a diferentes dimensiones del entorno laboral (individual, colectiva, estructural y emocional), y puede ser adaptada según las necesidades y características de la organización.

    .row.align-items-center.mb-5
      .col-lg-4
        figure
          img(src="@/assets/curso/tema3/2.png", alt="", data-aos="zoom-in").mb-4.mb-lg-0
      .col-lg-8
        p(data-aos="fade-left") 
        LineaTiempoD.color-primario.large-2(data-aos="fade-left")
          div(numero="1" titulo="Programas de <em>Mindfulness</em>") 
            ul.lista-ul--color
              li.mb-0.d-flex
                i.far.fa-arrow-alt-circle-right
                p.mb-0 Promueven la conciencia plena del presente sin juicios. 
              li.mb-0.d-flex
                i.far.fa-arrow-alt-circle-right
                p.mb-0 Beneficios: disminución del estrés, mejora emocional y reducción del <em>burnout</em>. 
            h5 Componentes:
            ul.lista-ul--color
              li.mb-0.d-flex
                i.far.fa-arrow-alt-circle-right
                p.mb-0 Talleres presenciales o virtuales (8-10 semanas).
              li.mb-0.d-flex
                i.far.fa-arrow-alt-circle-right
                p.mb-0 Prácticas diarias breves (respiración, escaneo corporal, atención plena).
              li.mb-0.d-flex
                i.far.fa-arrow-alt-circle-right
                p.mb-0 Capacitación a líderes.
              li.mb-0.d-flex
                i.far.fa-arrow-alt-circle-right
                p.mb-0 Integración en reuniones y pausas activas.
          div(numero="2" titulo="Equilibrio vida–trabajo (<em>Work–Life Balance</em>)")
            ul.lista-ul--color
              li.mb-0.d-flex
                i.far.fa-arrow-alt-circle-right
                p.mb-0 Busca armonizar responsabilidades laborales y personales.  
              li.mb-0.d-flex
                i.far.fa-arrow-alt-circle-right
                p.mb-0 Factores que lo afectan: jornadas extensas, uso excesivo de tecnología, carga laboral, rigidez horaria. 
            h5 Estrategias:
            ul.lista-ul--color
              li.mb-0.d-flex
                i.far.fa-arrow-alt-circle-right
                p.mb-0 Flexibilidad laboral (teletrabajo, semanas comprimidas)
              li.mb-0.d-flex
                i.far.fa-arrow-alt-circle-right
                p.mb-0 Licencias ampliadas (cuidado, maternidad/paternidad, estudio).
              li.mb-0.d-flex
                i.far.fa-arrow-alt-circle-right
                p.mb-0 Liderazgo respetuoso del tiempo personal.
              li.mb-0.d-flex
                i.far.fa-arrow-alt-circle-right
                p.mb-0 Programas de autocuidado y gestión del tiempo.
          div(numero="3" titulo="Intervenciones grupales")
            ul.lista-ul--color
              li.mb-0.d-flex
                i.far.fa-arrow-alt-circle-right
                p.mb-0 Fomentan la cohesión social y el bienestar colectivo. 
              li.mb-0.d-flex
                i.far.fa-arrow-alt-circle-right
                p.mb-0 Mejoran el clima organizacional y fortalecen redes de apoyo.  
            h5 Tipos de intervención:
            ul.lista-ul--color
              li.mb-0.d-flex
                i.far.fa-arrow-alt-circle-right
                p.mb-0 Talleres psicoeducativos (manejo del estrés, comunicación asertiva, inteligencia emocional)
              li.mb-0.d-flex
                i.far.fa-arrow-alt-circle-right
                p.mb-0 Grupos de apoyo psicológico.
              li.mb-0.d-flex
                i.far.fa-arrow-alt-circle-right
                p.mb-0 Actividades de integración.
              li.mb-0.d-flex
                i.far.fa-arrow-alt-circle-right
                p.mb-0 Círculos de diálogo colaborativo. 

          div(numero="4" titulo="Intervenciones individuales") 
            ul.lista-ul--color
              li.mb-0.d-flex
                i.far.fa-arrow-alt-circle-right
                p.mb-0 Dirigidas a trabajadores con malestar o riesgo psicosocial.   
              li.mb-0.d-flex
                i.far.fa-arrow-alt-circle-right
                p.mb-0 Atienden necesidades específicas de forma ética y confidencial.
            h5 Ejemplos:
            ul.lista-ul--color
              li.mb-0.d-flex
                i.far.fa-arrow-alt-circle-right
                p.mb-0 Atención psicológica individual breve.
              li.mb-0.d-flex
                i.far.fa-arrow-alt-circle-right
                p.mb-0 <em>Coaching</em> de bienestar.
              li.mb-0.d-flex
                i.far.fa-arrow-alt-circle-right
                p.mb-0 Planes de adaptación laboral.
              li.mb-0.d-flex
                i.far.fa-arrow-alt-circle-right
                p.mb-0 Seguimiento personalizado basado en evaluación.

    p.mb-5 Las consideraciones éticas y organizacionales son: 

    .bg-color-4.bg-full-width.p-4.px-md-5
      .row.justify-content-center.align-items-center
        .col-lg-12
          .row.justify-content-center.align-items-center
            .col-lg-8(data-aos="fade-left").mb-3.mb-lg-0
              ul.lista-ul--color
                li.mb-0.d-flex
                  i.far.fa-arrow-alt-circle-right
                  p.mb-0 La participación debe ser voluntaria y respetuosa.
                li.mb-0.d-flex
                  i.far.fa-arrow-alt-circle-right
                  p.mb-0 Evitar patologizar el malestar cotidiano o normalizar la sobreexigencia.
                li.mb-0.d-flex
                  i.far.fa-arrow-alt-circle-right
                  p.mb-0 Las actividades de bienestar no deben percibirse como “extras” obligatorias.
                li.mb-0.d-flex
                  i.far.fa-arrow-alt-circle-right
                  p.mb-0 Las estrategias deben estar alineadas con la cultura organizacional y contar con respaldo directivo genuino.
            .col-lg-4(data-aos="zoom-in")
              img.img-fluid(src='@/assets/curso/tema3/3.svg', style="max-width:486px", alt="" ).mx-auto.mx-lg-0.ms-lg-auto.mb-4.mb-lg-0
    
    .bg-full-width.bg-color-5.mb-5
      .px-4.px-md-5.py-4
        .row.align-items-center
          .col-lg-auto
            img(src="@/assets/curso/tema3/4.svg", style="max-width: 90px").mx-auto
          .col-lg
            p.mb-0 El diseño de estrategias de promoción del bienestar no es un lujo, sino una inversión estratégica que repercute directamente en la salud, el compromiso y la productividad de los trabajadores. La integración de prácticas como el <em>mindfulness</em>, la conciliación vida–trabajo y las intervenciones grupales e individuales, genera transformaciones reales y sostenibles en la cultura organizacional. Estas acciones deben ser contextualizadas, participativas y sostenidas en el tiempo para consolidar entornos laborales sanos, resilientes e innovadores.o.


    .bg-full-width.border-top.actividad.bg-color-actividad
      .p-4.p-md-5
        #Actividad                
          <Actividad :cuestionario="cuestionario"/>

    .bg-full-width.border-top.color-primario
      .p-4.p-md-5
        h2(data-aos="fade-left") MATERIAL COMPLEMENTARIO
        .row.material-complementario
          .col-12.col-md-6.col-lg-7
            p Los invitamos a explorar el material complementario de este curso, en esta sección encontrará recursos que le permitirán profundizar  y enriquecer su aprendizaje en los temas tratados en esta unidad.

            p.d-flex.my-4
              img.me-3(src='@/assets/componentes/link.svg' :style="{'max-width':'16px'}")
              a(href="https://www.insst.es/documents/94886/96076/Riesgos+Psicosociales+en+el+Trabajo+y+Salud+Ocupacional " target="_blank" rel="noopener noreferrer") Peiró, J. M., & Bravo, M. J. (1999). Riesgos psicosociales en el trabajo y salud ocupacional. Instituto Nacional de Seguridad e Higiene en el Trabajo (INSHT). 

            p.d-flex.my-4
              img.me-3(src='@/assets/componentes/link.svg' :style="{'max-width':'16px'}")
              a(href="https://www.insst.es " target="_blank" rel="noopener noreferrer") https://www.insst.es 


            p.d-flex.my-4
              img.me-3(src='@/assets/template/icono-yt.svg' :style="{'max-width':'16px'}")
              a(href="https://www.youtube.com/watch?v=jIMGtWD40ig " target="_blank" rel="noopener noreferrer") Easy Zen. (2017, 1 de octubre). Meditación estrés laboral | elimina ansiedad, nervios y estrés | relajación para el estrés|Easy Zen [Vídeo]. YouTube. 



          .col-12.col-md-6.col-lg-3.offset-lg-1
            figure
              img(src='@/assets/componentes/material-complementario.svg', alt='')

</template>

<script>
import Actividad from '@/components/actividad/Actividad.vue'
export default {
  name: 'Tema4',
  components: {
    Actividad,
  },
  data() {
    return {
      cuestionario: {
        tema: 'Herramientas colaborativas para la construcción de paz',
        titulo: 'Ponte a prueba',
        introduccion:
          'Demuestra lo que aprendiste en esta unidad y pon a prueba tus conocimientos.',
        barajarPreguntas: true,
        preguntas: [
          {
            id: 1,
            texto:
              'Según la resolución 2764 de 2022, ¿qué institución validó la batería de instrumentos psicosociales?',
            imagen: '',
            barajarRespuestas: true,
            opciones: [
              {
                id: 'a',
                texto: 'Universidad Nacional de Colombia',
                esCorrecta: false,
              },
              {
                id: 'b',
                texto: 'Pontificia Universidad Javeriana',
                esCorrecta: true,
              },
              {
                id: 'c',
                texto: 'Universidad de los Andes',
                esCorrecta: false,
              },
              {
                id: 'd',
                texto: 'Universidad del Rosario',
                esCorrecta: false,
              },
            ],
            mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
            mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
          },
          {
            id: 2,
            texto:
              '¿Cuál de estas dimensiones NO pertenece a la batería de riesgos psicosociales en Colombia?',
            imagen: '',
            barajarRespuestas: true,
            opciones: [
              {
                id: 'a',
                texto: 'Demandas Psicológicas',
                esCorrecta: false,
              },
              {
                id: 'b',
                texto: 'Control del Trabajo',
                esCorrecta: false,
              },
              {
                id: 'c',
                texto: 'Ergonomía Física',
                esCorrecta: true,
              },
              {
                id: 'd',
                texto: 'Violencia y Acoso Laboral',
                esCorrecta: false,
              },
            ],
            mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
            mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
          },
          {
            id: 3,
            texto:
              '¿Qué ley obliga a las ARL a promover la salud mental en el trabajo en Colombia?',
            imagen: '',
            barajarRespuestas: true,
            opciones: [
              {
                id: 'a',
                texto: 'Ley 1616 de 2013',
                esCorrecta: true,
              },
              {
                id: 'b',
                texto: 'Ley 2191 de 2022',
                esCorrecta: false,
              },
              {
                id: 'c',
                texto: 'Ley 1010 de 2006',
                esCorrecta: false,
              },
              {
                id: 'd',
                texto: 'Ley 100 de 1993',
                esCorrecta: false,
              },
            ],
            mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
            mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
          },
          {
            id: 4,
            texto: '¿Cuál es la definición de carga mental según el documento?',
            imagen: '',
            barajarRespuestas: true,
            opciones: [
              {
                id: 'a',
                texto: 'Esfuerzo físico por tareas repetitivas',
                esCorrecta: false,
              },
              {
                id: 'b',
                texto: 'Esfuerzo intelectual requerido para realizar funciones',
                esCorrecta: true,
              },
              {
                id: 'c',
                texto: 'Tiempo dedicado a pausas activas',
                esCorrecta: false,
              },
              {
                id: 'd',
                texto: 'Nivel de ruido en el entorno laboral',
                esCorrecta: false,
              },
            ],
            mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
            mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
          },
          {
            id: 5,
            texto:
              '¿Qué estrategia se sugiere para mejorar la resiliencia organizacional?',
            imagen: '',
            barajarRespuestas: true,
            opciones: [
              {
                id: 'a',
                texto: 'Aumentar la carga de trabajo',
                esCorrecta: false,
              },
              {
                id: 'b',
                texto: 'Desarrollar liderazgo empático y redes de apoyo',
                esCorrecta: true,
              },
              {
                id: 'c',
                texto: 'Desarrollar liderazgo empático y redes de apoyo',
                esCorrecta: false,
              },
              {
                id: 'd',
                texto: 'Eliminación de formación continua',
                esCorrecta: false,
              },
            ],
            mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
            mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
          },
        ],
        mensaje_final_aprobado:
          '¡Felicidades! Has superado la prueba con éxito.',
        mensaje_final_reprobado:
          'Te recomendamos repasar nuevamente la unidad para reforzar los conceptos clave antes de volver a intentarlo.',
      },
    }
  },
  mounted() {
    this.$nextTick(() => {
      this.$aosRefresh()
    })
  },
}
</script>

<style lang="sass">
.bg-color-actividad
  background-color: #EBF1F5
</style>
