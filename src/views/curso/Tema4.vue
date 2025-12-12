<template lang="pug">
.curso-main-container.pb-3
  BannerInterno(:subTitulo="'4. Indicadores de Desempeño en Programas de Salud Mental y Medicina del Trabajo.'")
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.overflow-hidden

    .bg-color-1.p-4.px-md-5.mb-5
      .row.justify-content-center.align-items-center
        .col-lg-12
          .row.justify-content-center.align-items-center
            .col-lg-9(data-aos="fade-left").mb-3.mb-lg-0
              p En el diseño y gestión de programas de salud mental y medicina del trabajo, la definición y seguimiento de indicadores de desempeño son fundamentales para evaluar su impacto en el bienestar de los trabajadores y en los resultados organizacionales. Estos indicadores permiten cuantificar fenómenos complejos, como el estrés psicológico o la calidad de vida laboral, facilitando la comparación de periodos, áreas y poblaciones dentro de la empresa.
              p.mb-0 Según la Organización Mundial de la Salud (OMS), por cada dólar invertido en salud mental en el lugar de trabajo se obtienen hasta cuatro dólares de retorno en productividad, lo que evidencia la relevancia estratégica de medir rigurosamente estos indicadores.
            .col-lg-3(data-aos="zoom-in")
              img.img-fluid(src='@/assets/curso/tema4/1.png', style="max-width:486px", alt="" ).mx-auto.mx-lg-0.ms-lg-auto.mb-4.mb-lg-0

    #t_4_1.titulo-segundo(data-aos="flip-up")
      h2 #[span 4.1] Productividad

    .row.mb-5
      .col-lg-4.mb-3.mb-lg-0
        figure
          img(src="@/assets/curso/tema4/2.png", data-aos="zoom-in")
      .col-lg-8
        p(data-aos="fade-left").mb-5 La productividad laboral es un indicador esencial que cuantifica la eficiencia con la que los recursos humanos generan valor en la organización. Se define como la relación entre el volumen de producción (o valor agregado) y la cantidad de trabajo empleado, generalmente medido en horas trabajadas o número de trabajadores; es decir, la producción por unidad de trabajo. A nivel agregado, la OCDE reportó una productividad media de 60,8 USD por hora trabajada en 2021, con variaciones significativas según el nivel de desarrollo y el sector económico.
    
        .bg-color-4.p-4(data-aos="fade-left")
          .row.align-items-start
            .col-lg-auto
              img(src="@/assets/curso/tema4/3.svg", style="max-width: 90px").mx-auto
            .col-lg
              p.mb-0 Cuando se traslada al ámbito de la salud laboral y mental, este indicador suele ajustarse incorporando factores de corrección que reflejen ausencias por enfermedad, licencias médicas o decrementos en el ritmo de trabajo debido a estrés o fatiga mental. Así, la productividad “ajustada” se calcula descontando la merma atribuible a problemas de salud y normalizando por las horas efectivas de trabajo sin incidentes de ausentismo o presentismo.

    .bg-color-3.mb-5(data-aos="fade-up")
      .row.justify-content-center.align-items-center
        .col-lg-auto.order-2
          figure
            img(src='@/assets/curso/tema4/4.png', alt='')
        .col-lg.order-1.mb-3.mb-lg-0
          .p-4.text-white
            p.mb-0(data-aos="fade-up") Los programas de salud mental y medicina del trabajo funcionan como motores estratégicos de competitividad, pues un adecuado manejo de la salud integral del trabajador disminuye el absentismo y el presentismo, mejora la concentración, la creatividad y el compromiso con los objetivos organizacionales. La medicina del trabajo, por su parte, previene lesiones, optimiza los puestos y garantiza condiciones ergonómicas, evitando parones forzados y retrabajos, y logrando un uso más eficiente de los recursos humanos y materiales.
    
    

    .bg-full-width.bg-color-8
      .px-4.px-md-5
        p.mb-5 Cuando una organización integra estos enfoques con una visión orientada a la productividad, puede establecer indicadores tangibles, como:
        .row.justify-content-center.align-items-stretch.mb-5
          .col-lg-4.mb-4(data-aos="zoom-in-up")
            .custom-image-card-2.h-100
              img.custom-image-card__image(src="@/assets/curso/tema4/5.png" alt="")
              .custom-image-card__text.p-4.text-center
                h5 Tasa de recuperación funcional
                p.mb-0 Mide el porcentaje de empleados que, tras una intervención médica o psicológica, recuperan su nivel óptimo de desempeño.
          .col-lg-4.mb-4(data-aos="zoom-in-down")
            .custom-image-card-2.h-100
              img.custom-image-card__image(src="@/assets/curso/tema4/6.png" alt="")
              .custom-image-card__text.p-4.text-center
                h5 Productividad operativa ajustada
                p.mb-0 Calcula la capacidad real de trabajo considerando ausencias, presentismo y adaptaciones ergonómicas.
          .col-lg-4.mb-4(data-aos="zoom-in-down")
            .custom-image-card-2.h-100
              img.custom-image-card__image(src="@/assets/curso/tema4/7.png" alt="")
              .custom-image-card__text.p-4.text-center
                h5 Reducción de días perdidos
                p.mb-0 Evalúa el impacto de la prevención de accidentes y problemas psicosociales sobre la continuidad operativa.
    
    p.mb-5 Más allá de los números, este enfoque fomenta una cultura de prevención y aprendizaje. Talleres de gestión del estrés, programas de <em>mindfulness</em> y evaluaciones médicas periódicas se convierten en hitos medibles, al responder preguntas como:

    .bg-color-12.bg-full-width.p-4.px-md-5
      .row.justify-content-center.align-items-center
        .col-lg-12
          .row.justify-content-center.align-items-center
            .col-lg-8(data-aos="fade-left").mb-3.mb-lg-0
              ul.lista-ul--color
                li.mb-0.d-flex
                  i.far.fa-arrow-alt-circle-right
                  p.mb-0 ¿En qué porcentaje bajó el índice de errores?
                li.mb-0.d-flex
                  i.far.fa-arrow-alt-circle-right
                  p.mb-0 ¿Cuánto mejoró la velocidad de respuesta?
                li.mb-0.d-flex
                  i.far.fa-arrow-alt-circle-right
                  p.mb-0 ¿Cuántas intervenciones tempranas evitaron bajas prolongadas?
              p Estos datos cierran el ciclo de mejora continua, fortalecen la comunicación entre Recursos Humanos, Operaciones y Finanzas, y respaldan decisiones estratégicas como ampliar recursos de salud mental o rediseñar espacios de trabajo.
            .col-lg-4(data-aos="zoom-in")
              img.img-fluid(src='@/assets/curso/tema4/8.svg', style="max-width:486px", alt="" ).mx-auto.mx-lg-0.ms-lg-auto.mb-4.mb-lg-0
    
    .bg-color-2.mb-5
      .px-4.px-md-5.py-4
        p.mb-0 Finalmente, observar la salud laboral desde la productividad no deshumaniza el cuidado; al contrario, lo eleva a un plano estratégico al demostrar que una fuerza laboral estable, sana y satisfecha es la mejor garantía de eficiencia, innovación y sostenibilidad empresarial..

    #t_4_2.titulo-segundo(data-aos="flip-up")
      h2 #[span 4.2] Absentismo
    
    .row.mb-5
      .col-lg-4.order-lg-2.mb-3.mb-lg-0
        figure
          img(src="@/assets/curso/tema4/9.png", data-aos="zoom-in")
      .col-lg-8.order-lg-1
        p(data-aos="fade-left").mb-5 El absentismo laboral es la proporción de tiempo de trabajo perdido por ausencias justificadas (enfermedades, licencias médicas) o no justificadas. Se considera un termómetro de la salud organizacional y un factor crítico de eficiencia. En el ámbito de la salud mental, el estrés crónico y los trastornos de ansiedad o depresión representan hasta el 30 % de las bajas en ciertos sectores, según Cinco Días y estudios de Redalyc. Esto evidencia tanto la carga psicofisiológica sobre los trabajadores como el impacto económico directo e indirecto de estas ausencias.

        .bg-color-6.p-4(data-aos="fade-left")
          p.mb-0 La medición sistemática del absentismo permite detectar patrones estacionales y diferencias internas según departamento, tipo de contrato o antigüedad. Por ejemplo, un análisis puede revelar que el equipo de atención al cliente sufre un incremento de bajas por ansiedad en los primeros trimestres, lo que justifica intervenciones preventivas antes de los periodos críticos.
    
    h2(data-aos="fade-left") Estrategias para reducir el absentismo
    p.mb-5 Las siguientes estrategias han demostrado impacto directo en la disminución del absentismo, especialmente el asociado a factores psicosociales:

    .bg-full-width.bg-fondo-slider.mb-5
      .p-4.p-md-5
        SlyderA(tipo="b").bg-white
          .row.align-items-center.p-4.p-md-5
            .col-lg-5.mb-3.mb-lg-0
              figure
                img(src="@/assets/curso/tema4/10.png")
            .col-lg-7
              h5 Programas de apoyo psicológico
              p Sesiones individuales, grupos de reflexión y líneas de ayuda 24/7. Reducción de hasta un 15 % en absentismo mental.
    
          .row.align-items-center.p-4.p-md-5
            .col-lg-5.mb-3.mb-lg-0
              figure
                img(src="@/assets/curso/tema4/11.png")
            .col-lg-7
              h5 Ajustes ergonómicos
              p Sillas con soporte lumbar, pausas activas y estaciones optimizadas. Disminuyen el desgaste físico y cognitivo.
          .row.align-items-center.p-4.p-md-5
            .col-lg-5.mb-3.mb-lg-0
              figure
                img(src="@/assets/curso/tema4/12.png")
            .col-lg-7
              h5 Herramientas tecnológicas
              p Plataformas de <em>e-health</em>, aplicaciones de autocontrol del ánimo y sistemas de alerta temprana para riesgos psicosociales.
    
          .row.align-items-center.p-4.p-md-5
            .col-lg-5.mb-3.mb-lg-0
              figure
                img(src="@/assets/curso/tema4/13.png")
            .col-lg-7
              h5 Indicadores complementarios
              p Uso de métricas para evaluar eficacia de los programas de salud laboral.
    
    h2(data-aos="fade-left") Indicadores de absentismo
    p.mb-5 Para medir la efectividad de las estrategias implementadas y el impacto económico del absentismo, se utilizan los siguientes indicadores:

    .bg-full-width.bg-color-14
      .px-4.px-md-5
        div.row.justify-content-center.align-items-stretch.mb-5
          div.col-lg-4.mb-4(data-aos="zoom-in-up")
            div.bg-color-white.box-shadow.px-4.py-5.h-100
              img.mx-auto.d-block.mb-4(src="@/assets/curso/tema4/14.svg" alt="" style="width: 90px")
              h5.text-center Duración media de licencias
              p.mb-0.text-center Evalúa la eficiencia de protocolos de seguimiento y retorno gradual.
        
          div.col-lg-4.mb-4(data-aos="zoom-in-up")
            div.bg-color-white.box-shadow.px-4.py-5.h-100
              img.mx-auto.d-block.mb-4(src="@/assets/curso/tema4/15.svg" alt="" style="width: 90px")
              h5.text-center Ratio de reincorporación temprana
              p.mb-0.text-center Mide la rapidez de recuperación funcional tras bajas psicológicas.
        
          div.col-lg-4.mb-4(data-aos="zoom-in-up")
            div.bg-color-white.box-shadow.px-4.py-5.h-100
              img.mx-auto.d-block.mb-4(src="@/assets/curso/tema4/16.svg" alt="" style="width: 90px")
              h5.text-center Coste total del absentismo
              p.mb-0.text-center Integra salarios durante la baja, horas extra y pérdida de productividad.

        .bg-full-width.bg-color-3.mb-5
          .px-4.px-md-5.py-4.text-white
            p.mb-0 El seguimiento continuo del absentismo convierte esta métrica en un indicador dinámico de gestión preventiva, capaz de anticipar riesgos psicosociales, reducir costes y fortalecer la resiliencia de la plantilla.

    .row.mb-5
      .col-lg-4.order-lg-2.mb-3.mb-lg-0
        figure
          img(src="@/assets/curso/tema4/17.png", data-aos="zoom-in")
      .col-lg-8.order-lg-1
        h2(data-aos="fade-left") Rotación de Personal (<em>Turnover</em>)
    
        .bg-color-1.px-4.pt-4(data-aos="fade-left").mb-3
          p La rotación de personal es la tasa de empleados que abandonan la organización (voluntaria o involuntariamente) durante un periodo determinado y que requieren reemplazo. Su cálculo es:
          .row.align-items-center.justify-content-center
            .col-lg-3.mb-3.mb-lg-0
              img(src="@/assets/curso/tema4/18.svg").mx-auto
            .col-lg-7
              img(src="@/assets/curso/tema4/26.svg").mx-auto
        p Una rotación elevada suele reflejar problemas de salud mental, climas organizacionales débiles o carencia de modelos de apoyo. El estrés crónico aumenta entre 1,5 y 2,8 veces la probabilidad de abandono. Además, los costes asociados al turnover oscilan entre 30 % y 200 % del salario anual, considerando:
    
    .row.justify-content-center.align-items-stretch.mb-3
      .col-lg-6.mb-3.mb-lg-0
        .bg-color-5.p-3(data-aos="fade-left").h-100
          .row.align-items-center
            .col-lg-auto
              img(src="@/assets/curso/tema4/19.svg", style="max-width: 90px").mx-auto
            .col-lg
              h5.mb-2 Costes directos
              p.mb-0 Reclutamiento, selección y formación.

      .col-lg-6.mb-3.mb-lg-0
        .bg-color-5.p-3(data-aos="fade-left").h-100
          .row.align-items-center
            .col-lg-auto
              img(src="@/assets/curso/tema4/20.svg", style="max-width: 90px").mx-auto
            .col-lg
              h5.mb-2 Costes indirectos
              p.mb-0 Pérdida de productividad, sobrecarga de equipos y deterioro del clima.

    p.mb-5 En puestos medios, el reemplazo suele costar entre 100 % y 150 % del salario, mientras que en roles ejecutivos o especializados puede llegar al 400 %.

    .bg-full-width.bg-color-8
      .px-4.px-md-5
        h2(data-aos="fade-left") Estrategias para reducir la rotación
        p.mb-5 A continuación, se presentan las estrategias más efectivas para retener talento y disminuir el impacto económico de la rotación:
        .row.justify-content-center.align-items-stretch.mb-5
          .col-lg-4.mb-4(data-aos="zoom-in-up")
            .custom-image-card-2.h-100
              img.custom-image-card__image(src="@/assets/curso/tema4/21.png" alt="")
              .custom-image-card__text.p-4.text-center
                h5 Planes de desarrollo y mentoría
                p.mb-0 Mejoran la proyección profesional y retienen talento.
          .col-lg-4.mb-4(data-aos="zoom-in-down")
            .custom-image-card-2.h-100
              img.custom-image-card__image(src="@/assets/curso/tema4/22.png" alt="")
              .custom-image-card__text.p-4.text-center
                h5 Modalidades flexibles de trabajo
                p.mb-0 Reducen la rotación voluntaria hasta un 30 %.
          .col-lg-4.mb-4(data-aos="zoom-in-down")
            .custom-image-card-2.h-100
              img.custom-image-card__image(src="@/assets/curso/tema4/23.png" alt="")
              .custom-image-card__text.p-4.text-center
                h5 Programas de salud mental
                p.mb-0 Coaching, <em>mindfulness</em> y líneas de ayuda reducen la rotación 20-30 %.

    h2(data-aos="fade-left") Indicadores de rotación
    p.mb-5 El seguimiento de estos indicadores permite anticipar riesgos, cuantificar pérdidas y evaluar la efectividad de las medidas de retención:

    .titulo-figura.mb-4
      h5 Tabla 3.
      span Indicadores de rotación
    .tabla-a.color-acento-botones.mb-3
      table
        thead
          tr
            th.bg-color-3.text-white Indicador
            th.bg-color-3.text-white Propósito
        tbody.bg-color-11
          tr
            td Tasa de rotación total
            td Evalúa la estabilidad de la plantilla.
          tr
            td Rotación voluntaria vs. involuntaria
            td Distingue entre decisión del empleado y gestión de la empresa.
          tr
            td Coste de rotación
            td Integra costes directos e indirectos del reemplazo.
          tr
            td Intención de abandono
            td Anticipa riesgos con encuestas de clima y análisis de compromiso.


    .bg-full-width.bg-color-2.mb-5
      .px-4.px-md-5.py-4
        .row.align-items-center
          .col-lg-auto
            img(src="@/assets/curso/tema4/24.svg", style="max-width: 90px").mx-auto
          .col-lg
            p.mb-0 La rotación de personal debe entenderse como un termómetro de salud organizacional y un motor estratégico de productividad. Su análisis detallado permite reducir costes de reemplazo, mejorar el compromiso y consolidar plantillas estables y sostenibles.

    #t_4_3.titulo-segundo(data-aos="flip-up")
      h2 #[span 4.3] Satisfacción laboral
    
    .bg-full-width.bg-color-8.mb-5
      .px-4.px-md-5
        p.mb-5 A continuación, se presenta un recurso educativo que aborda la importancia de la satisfacción laboral como motor de bienestar, compromiso y productividad organizacional, destacando sus indicadores clave y estrategias para fortalecer la motivación y la innovación en los equipos de trabajo.

        .row.justify-content-center.align-items-center
          .col-lg-6.order-lg-2.mb-3.mb-lg-0
            figure
              img(src="@/assets/curso/tema4/25.svg", data-aos="zoom-in")
          .col-lg-6.order-lg-1
   
            TarjetaAudio.color-acento-botones.bg-color-white.mb-3(
              texto="Fundamentos de la innovación estratégica"
              tiempo
              :audio="require('../../assets/curso/podcast/podcast1.mp3')"
            )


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
              a(href="https://cincodias.elpais.com/legal/2025-03-17/culturas-empresariales-saludables-la-clave-esta-en-prevenir-los-riesgos-psicosociales-y-la-salud-mental.html " target="_blank" rel="noopener noreferrer") Cinco Días. “Culturas empresariales saludables: la clave está en prevenir los riesgos psicosociales y la salud mental.” El País; 17 Mar 2025

            p.d-flex.my-4
              img.me-3(src='@/assets/componentes/link.svg' :style="{'max-width':'16px'}")
              a(href="https://doi.org/10.18041/2382-3240/saber.2024v19n2.12288" target="_blank" rel="noopener noreferrer") González, M. “Salario emocional y sus efectos en la productividad laboral: un análisis.” Revista de Psicología Organizacional; 2020. 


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
