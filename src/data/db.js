import { fallbackPortrait } from './portraits';

export const DB = {
  facil: [
    {
      name: "Farid García Cereceres",
      group: "Grupo 5DV • CETis 58",
      photos: ["Farid.jpg", "Farid"],
      spritePalette: { skin: "#c88e6b", hair: "#1c1c1c", shirt: "#e11d48", pants: "#1e293b" },
      svg: fallbackPortrait("#c88e6b", "#1c1c1c", "#ffffff"),
      variants: [
        {
          stamps: 0,
          visual: "Su cuadernillo huele a comida de la cooperativa y tiene manchas de salsa.",
          excuse: "Profe Cristian, le juro que sí hice las 8 prácticas de la semana, pero ayer mi perro se comió exactamente las hojas donde iban los sellos.",
          notebook: {
            condition: "Hojas cortadas",
            details: "Las hojas faltantes tienen cortes rectos hechos con tijeras, no mordidas. No hay ningún sello del parcial estampado.",
            pattern: [0, 0, 0, 0, 0, 0, 0, 0]
          },
          prefecture: "Sin reportes de inasistencia. Farid García Cereceres asistió toda la semana con normalidad.",
          history: "Suele pedir prórroga el último día de entrega de cada parcial.",
          truth: false,
          why: "¡Mentira! Las hojas fueron cortadas con tijeras y no tiene ningún sello previo."
        },
        {
          stamps: 7,
          visual: "Trae su cuadernillo limpio y en la mano muestra un pase de dirección.",
          excuse: "Profe, ayer me mandaron llamar de coordinación en la última hora cuando sellaba; aquí está la práctica 8 resuelta y mi pase.",
          notebook: {
            condition: "Al corriente",
            details: "Tiene 7 sellos en orden y la práctica 8 está terminada con desarrollo completo en su cuadernillo.",
            pattern: [1, 1, 1, 1, 1, 1, 1, 0]
          },
          prefecture: "Coordinación confirma que Farid fue citado en los últimos 10 minutos de la clase de ayer.",
          history: "A veces se distrae, pero cuando entrega su cuaderno completo sí cumple.",
          truth: true,
          why: "¡Verdad! Coordinación respalda su salida al final de clase y la práctica 8 está hecha."
        },
        {
          stamps: 2,
          visual: "Llega sonriendo como si no pasara nada y entrega casi en blanco.",
          excuse: "Profe, yo sí hice todo en mi mente y en mi celular, solo no lo pasé al cuadernillo porque se me descargó.",
          notebook: {
            condition: "Incompleto",
            details: "Solo tiene 2 sellos de semanas pasadas; las actividades 3 a 8 no están contestadas en la libreta.",
            pattern: [1, 1, 0, 0, 0, 0, 0, 0]
          },
          prefecture: "Sin incidencias ni reportes especiales.",
          history: "Suele confundir apuntes mentales con trabajo entregado.",
          truth: false,
          why: "¡Mentira! Las actividades en cuadernillo no se califican de memoria ni por celular descargado."
        }
      ]
    },
    {
      name: "Javier Lambaren Valentin",
      group: "Grupo 5DV • CETis 58",
      photos: ["Javier.jpg", "Javier"],
      spritePalette: { skin: "#d29b76", hair: "#1f1d1b", shirt: "#2563eb", pants: "#1e293b" },
      svg: fallbackPortrait("#d29b76", "#1f1d1b", "#ffffff"),
      variants: [
        {
          stamps: 6,
          visual: "Viene un poco pálido, trae pulsera hospitalaria del IMSS y su justificante sellado.",
          excuse: "Profe, estuve internado dos días por infección estomacal y apenas hoy regresé. Aquí traigo las últimas 2 prácticas terminadas y mi receta.",
          notebook: {
            condition: "Limpio y al corriente",
            details: "Tiene 6 sellos en orden y las prácticas 7 y 8 ya están resueltas con letra clara y fecha correspondiente.",
            pattern: [1, 1, 1, 1, 1, 1, 0, 0]
          },
          prefecture: "Justificante médico oficial validado por Trabajo Social del CETis 58 por incapacidad de dos días.",
          history: "Alumno cumplido, mantiene buen ritmo durante todo el semestre.",
          truth: true,
          why: "¡Verdad! Su justificante está validado y las prácticas faltantes están completas."
        },
        {
          stamps: 3,
          visual: "Trae un justificante de hace un mes doblado y sin fecha de esta semana.",
          excuse: "Profe, por este justificante médico no hice las prácticas de esta semana ni las anteriores.",
          notebook: {
            condition: "Atrasado",
            details: "Solo cuenta con 3 sellos; las prácticas 4 a 8 están pendientes y sin avance.",
            pattern: [1, 1, 1, 0, 0, 0, 0, 0]
          },
          prefecture: "El justificante mostrado corresponde al mes pasado y no cubre esta semana.",
          history: "Normalmente es puntual, pero hoy quiso estirar un justificante viejo.",
          truth: false,
          why: "¡Mentira! El justificante es de otra fecha y no justifica las prácticas pendientes."
        }
      ]
    },
    {
      name: "Cristian Ortiz Soledad",
      group: "Grupo 5DV • CETis 58",
      photos: ["Cristian.jpg", "Cristian"],
      spritePalette: { skin: "#d9a37e", hair: "#1b1a19", shirt: "#059669", pants: "#1e293b" },
      svg: fallbackPortrait("#d9a37e", "#1b1a19", "#ffffff"),
      variants: [
        {
          stamps: 7,
          visual: "Se muestra tranquilo y porta gafete del Concurso Estatal de Prototipos DGETI.",
          excuse: "Profe Cristian, jueves y viernes estuve en la expo académica de la DGETI representando al CETis 58; solo me falta el sello de la última práctica.",
          notebook: {
            condition: "Ordenado",
            details: "Cuenta con 7 de 8 sellos y la práctica 8 ya está terminada y revisada en su borrador.",
            pattern: [1, 1, 1, 1, 1, 1, 1, 0]
          },
          prefecture: "Oficio de comisión académica firmado por Subdirección Académica autorizando salida jueves y viernes.",
          history: "Participa en prototipos y programación con buen desempeño.",
          truth: true,
          why: "¡Verdad! Prefectura tiene su comisión oficial de la DGETI y su práctica está lista."
        },
        {
          stamps: 4,
          visual: "Dice haber estado en comisión, pero no trae gafete ni oficio.",
          excuse: "Profe, estuve toda la semana en comisión en otro salón ayudando a armar una bocina, por eso no tengo sellos.",
          notebook: {
            condition: "Faltan sellos",
            details: "Tiene 4 sellos y las prácticas 5 a 8 están sin contestar.",
            pattern: [1, 1, 1, 1, 0, 0, 0, 0]
          },
          prefecture: "No existe ningún oficio de comisión a nombre de Cristian Ortiz Soledad esta semana.",
          history: "Buen alumno en lo técnico, pero esta vez no hay respaldo oficial.",
          truth: false,
          why: "¡Mentira! No hay ningún oficio de comisión registrado y le faltan prácticas."
        }
      ]
    },
    {
      name: "Erick Hernández Meza",
      group: "Grupo 5DV • CETis 58",
      photos: ["Erick.jpg", "Erick"],
      spritePalette: { skin: "#dfb08c", hair: "#231f1e", shirt: "#7c3aed", pants: "#1e293b" },
      svg: fallbackPortrait("#dfb08c", "#231f1e", "#ffffff", true, true, true),
      variants: [
        {
          stamps: 1,
          visual: "Trae audífonos al cuello, cara de desvelado y su cuadernillo está casi vacío.",
          excuse: "Profe, se fue la luz cuatro días seguidos en toda la ciudad y por eso no pude hacer las actividades a mano en mi cuadernillo.",
          notebook: {
            condition: "Casi en blanco",
            details: "Solo tiene la portada y la primera actividad; las prácticas 2 a 8 están sin contestar.",
            pattern: [1, 0, 0, 0, 0, 0, 0, 0]
          },
          prefecture: "No hubo apagón general ni reporte de falla eléctrica en el plantel o zona escolar.",
          history: "Ayer estuvo conectado en línea hasta altas horas de la madrugada.",
          truth: false,
          why: "¡Mentira! Escribir a mano en cuadernillo no requiere luz eléctrica y no hubo apagón general."
        },
        {
          stamps: 7,
          visual: "Hoy viene sin audífonos y entrega su cuaderno con todos los ejercicios resueltos.",
          excuse: "Sí anduve medio dormido estos días profe, pero ya terminé la práctica 8 aquí en el cuadernillo para su sello.",
          notebook: {
            condition: "Completo",
            details: "7 sellos previos y práctica 8 terminada con todos los puntos solicitados.",
            pattern: [1, 1, 1, 1, 1, 1, 1, 0]
          },
          prefecture: "Asistencia normal durante la semana.",
          history: "A veces se desvela, pero cuando se pone al corriente cumple.",
          truth: true,
          why: "¡Verdad! Esta vez no puso excusa falsa y la práctica 8 está terminada."
        }
      ]
    },
    {
      name: "Joseph García Leyva",
      group: "Grupo 5DV • CETis 58",
      photos: ["Joseph.jpg", "Joseph"],
      spritePalette: { skin: "#d6a17c", hair: "#181818", shirt: "#ea580c", pants: "#1e293b" },
      svg: fallbackPortrait("#d6a17c", "#181818", "#ffffff"),
      variants: [
        {
          stamps: 7,
          visual: "Trae su cuadernillo bien cuidado y habla con seguridad.",
          excuse: "Profe, ayer usted me revisó la práctica 8 en el laboratorio y me dijo que pasara hoy por el sello porque ya había sonado el timbre.",
          notebook: {
            condition: "Al corriente",
            details: "Tiene 7 sellos previos y en la práctica 8 aparece tu nota a lápiz: 'Revisado en lab - pendiente sello'.",
            pattern: [1, 1, 1, 1, 1, 1, 1, 0]
          },
          prefecture: "Sin incidencias. Asistencia completa en el laboratorio de cómputo.",
          history: "Entrega sus prácticas de programación a tiempo.",
          truth: true,
          why: "¡Verdad! Tu nota en el cuadernillo confirma que el trabajo ya había sido revisado."
        },
        {
          stamps: 3,
          visual: "Dice que el sistema se llevó sus sellos aunque los sellos son físicos.",
          excuse: "Profe, se actualizó mi sistema y se me borraron los sellos del cuaderno.",
          notebook: {
            condition: "Solo 3 sellos",
            details: "Los sellos son físicos en papel; solo hay 3 estampados y faltan prácticas.",
            pattern: [1, 1, 1, 0, 0, 0, 0, 0]
          },
          prefecture: "Sin novedades.",
          history: "Normalmente no falla, pero esta excusa no tiene sentido.",
          truth: false,
          why: "¡Mentira! Una actualización de sistema no borra sellos físicos de tinta en papel."
        }
      ]
    },
    {
      name: "Valeria Mendoza Ríos",
      group: "Grupo 5DV • CETis 58",
      photos: ["Valeria"],
      spritePalette: { skin: "#e2b494", hair: "#3b2416", shirt: "#db2777", pants: "#1e293b" },
      svg: fallbackPortrait("#e2b494", "#3b2416", "#ffffff"),
      variants: [
        {
          stamps: 2,
          visual: "Tiene corrector líquido fresco y el nombre de otro alumno tachado en la portada.",
          excuse: "Este cuadernillo es mío desde agosto profe, solo puse corrector donde me equivoqué al escribir.",
          notebook: {
            condition: "Portada alterada",
            details: "A contraluz se lee el nombre de otro estudiante de otro grupo debajo del corrector.",
            pattern: [1, 1, 0, 0, 0, 0, 0, 0]
          },
          prefecture: "Sin reportes registrados.",
          history: "No entregó cuadernillo en la revisión intermedia.",
          truth: false,
          why: "¡Mentira! Intentó ocultar el nombre del verdadero dueño del cuadernillo."
        },
        {
          stamps: 7,
          visual: "Trae su cuaderno limpio y bien marcado con su nombre real.",
          excuse: "Profe, ayer me faltó el sello de la práctica 8 porque no alcancé a pasar antes de que cerrara el salón.",
          notebook: {
            condition: "Al corriente",
            details: "7 sellos previos y práctica 8 resuelta con limpieza.",
            pattern: [1, 1, 1, 1, 1, 1, 1, 0]
          },
          prefecture: "Asistencia completa.",
          history: "Hoy sí trae su trabajo completo y propio.",
          truth: true,
          why: "¡Verdad! Su cuaderno está en orden y la práctica 8 está terminada."
        }
      ]
    },
    {
      name: "Diego Morales Castro",
      group: "Grupo 5DV • CETis 58",
      photos: ["Diego"],
      spritePalette: { skin: "#c9916d", hair: "#1c1c1c", shirt: "#0891b2", pants: "#1e293b" },
      svg: fallbackPortrait("#c9916d", "#1c1c1c", "#ffffff"),
      variants: [
        {
          stamps: 6,
          visual: "Trae vendaje en la mano derecha y escribe con dificultad con la izquierda.",
          excuse: "Me esguincé la muñeca derecha el lunes en educación física; aquí traigo las últimas 2 prácticas hechas con la izquierda.",
          notebook: {
            condition: "Con esfuerzo visible",
            details: "6 sellos completos y las prácticas 7 y 8 resueltas con trazo hecho con la mano izquierda.",
            pattern: [1, 1, 1, 1, 1, 1, 0, 0]
          },
          prefecture: "Reporte de enfermería escolar del lunes por esguince en muñeca derecha.",
          history: "Buen desempeño general en el semestre.",
          truth: true,
          why: "¡Verdad! Enfermería respalda el esguince y el alumno completó sus prácticas."
        },
        {
          stamps: 1,
          visual: "No trae vendaje y mueve ambas manos sin problema.",
          excuse: "Por un dolorcito imaginario no pude hacer ninguna de las prácticas desde el martes.",
          notebook: {
            condition: "Incompleto",
            details: "Solo 1 sello; prácticas 2 a 8 sin responder.",
            pattern: [1, 0, 0, 0, 0, 0, 0, 0]
          },
          prefecture: "Sin visita a enfermería ni reporte médico.",
          history: "Suele buscar pretextos cuando se atrasa.",
          truth: false,
          why: "¡Mentira! No hay reporte médico ni justificación para tantas prácticas sin hacer."
        }
      ]
    },
    {
      name: "Sofía Navarro López",
      group: "Grupo 5DV • CETis 58",
      photos: ["Sofia"],
      spritePalette: { skin: "#e5b99b", hair: "#2d1d14", shirt: "#ca8a04", pants: "#1e293b" },
      svg: fallbackPortrait("#e5b99b", "#2d1d14", "#ffffff"),
      variants: [
        {
          stamps: 0,
          visual: "Presenta una libreta nueva que todavía conserva la etiqueta de precio.",
          excuse: "Profe, este cuadernillo lo uso desde el inicio del semestre, solo que lo cuido mucho.",
          notebook: {
            condition: "Recién comprado",
            details: "Hojas sin uso previo y todas las fechas escritas con la misma tinta de golpe hoy mismo.",
            pattern: [0, 0, 0, 0, 0, 0, 0, 0]
          },
          prefecture: "Llegó 20 minutos tarde hoy tras pasar por la papelería de la esquina.",
          history: "Casi nunca sacaba cuaderno en clase.",
          truth: false,
          why: "¡Mentira! Compró la libreta hoy mismo y escribió las fechas de prisa."
        },
        {
          stamps: 7,
          visual: "Trae su cuaderno usado de todo el parcial y la última actividad lista.",
          excuse: "Profe, aquí traigo mi cuaderno con 7 sellos y la práctica 8 terminada para revisión.",
          notebook: {
            condition: "Al corriente",
            details: "7 sellos previos y práctica 8 contestada correctamente.",
            pattern: [1, 1, 1, 1, 1, 1, 1, 0]
          },
          prefecture: "Asistencia regular.",
          history: "Cuando se aplica, entrega a tiempo.",
          truth: true,
          why: "¡Verdad! El cuaderno está completo y la práctica 8 está resuelta."
        }
      ]
    }
  ],

  normal: [
    {
      name: "Farid García Cereceres",
      group: "Grupo 5DV • CETis 58",
      photos: ["Farid.jpg", "Farid"],
      spritePalette: { skin: "#c88e6b", hair: "#1c1c1c", shirt: "#e11d48", pants: "#1e293b" },
      svg: fallbackPortrait("#c88e6b", "#1c1c1c", "#ffffff"),
      variants: [
        {
          stamps: 5,
          visual: "Asegura que ayer dejó su cuaderno en el escritorio, pero lo trae en la mano.",
          excuse: "Profe, ayer le dejé el cuaderno en su mesa para que sellara las prácticas 6 y 7, pero hoy lo vi en mi mochila.",
          notebook: {
            condition: "Sin resolver",
            details: "Las prácticas 6 y 7 están en blanco y la fecha escrita arriba es de hoy.",
            pattern: [1, 1, 1, 1, 1, 0, 0, 0]
          },
          prefecture: "Asistencia normal ayer; no se dejó cuaderno en Prefectura.",
          history: "Suele improvisar excusas de último minuto.",
          truth: false,
          why: "¡Mentira! Las prácticas 6 y 7 ni siquiera estaban contestadas ayer."
        },
        {
          stamps: 7,
          visual: "Entrega su cuadernillo ordenado y trae nota de revisión de práctica 8.",
          excuse: "Profe, ayer alcancé a hacer la práctica 8 pero ya estaba guardando su sello; aquí está lista.",
          notebook: {
            condition: "Práctica completa",
            details: "7 sellos previos y práctica 8 resuelta con todos los pasos solicitados.",
            pattern: [1, 1, 1, 1, 1, 1, 1, 0]
          },
          prefecture: "Asistencia completa ayer.",
          history: "Esta semana sí cumplió con su entrega.",
          truth: true,
          why: "¡Verdad! La práctica 8 está terminada y asistió con normalidad."
        }
      ]
    },
    {
      name: "Javier Lambaren Valentin",
      group: "Grupo 5DV • CETis 58",
      photos: ["Javier.jpg", "Javier"],
      spritePalette: { skin: "#d29b76", hair: "#1f1d1b", shirt: "#2563eb", pants: "#1e293b" },
      svg: fallbackPortrait("#d29b76", "#1f1d1b", "#ffffff"),
      variants: [
        {
          stamps: 6,
          visual: "Trae comprobante de cita médica de ayer por la tarde y las prácticas 7 y 8 hechas.",
          excuse: "Ayer salí con pase médico por la tarde y aquí traigo las últimas 2 prácticas terminadas.",
          notebook: {
            condition: "Al corriente",
            details: "6 sellos previos y prácticas 7 y 8 resueltas con letra clara.",
            pattern: [1, 1, 1, 1, 1, 1, 0, 0]
          },
          prefecture: "Pase de salida médica validado por Trabajo Social ayer por la tarde.",
          history: "Muy cumplido cuando presenta justificante.",
          truth: true,
          why: "¡Verdad! Trabajo Social valida el pase y completó las prácticas."
        },
        {
          stamps: 4,
          visual: "Muestra una receta de otra semana y le faltan 4 sellos.",
          excuse: "Por esta consulta no pude hacer las últimas 4 prácticas de la semana.",
          notebook: {
            condition: "Incompleto",
            details: "Faltan las prácticas 5 a 8 por responder.",
            pattern: [1, 1, 1, 1, 0, 0, 0, 0]
          },
          prefecture: "La receta es de hace dos semanas; asistió toda esta semana.",
          history: "Normalmente responsable, pero esta fecha no cuadra.",
          truth: false,
          why: "¡Mentira! La receta es de otra fecha y asistió con normalidad esta semana."
        }
      ]
    },
    {
      name: "Cristian Ortiz Soledad",
      group: "Grupo 5DV • CETis 58",
      photos: ["Cristian.jpg", "Cristian"],
      spritePalette: { skin: "#d9a37e", hair: "#1b1a19", shirt: "#059669", pants: "#1e293b" },
      svg: fallbackPortrait("#d9a37e", "#1b1a19", "#ffffff"),
      variants: [
        {
          stamps: 7,
          visual: "Trae oficio de apoyo a evento académico del plantel y la práctica 8 lista.",
          excuse: "El miércoles me comisionaron a apoyar en la muestra de proyectos; aquí está la práctica 8 resuelta.",
          notebook: {
            condition: "Práctica completa",
            details: "7 sellos previos y práctica 8 terminada con buena presentación.",
            pattern: [1, 1, 1, 1, 1, 1, 1, 0]
          },
          prefecture: "Oficio de comisión registrado el miércoles en Subdirección.",
          history: "Participativo y cumplido.",
          truth: true,
          why: "¡Verdad! Subdirección confirma la comisión y la práctica está completa."
        },
        {
          stamps: 5,
          visual: "Dice haber estado en comisión todo el jueves, pero no hay registro.",
          excuse: "El jueves estuve en comisión en el auditorio y por eso me faltan 3 prácticas.",
          notebook: {
            condition: "Sin contestar",
            details: "Las prácticas 6, 7 y 8 no están resueltas.",
            pattern: [1, 1, 1, 1, 1, 0, 0, 0]
          },
          prefecture: "No hubo comisión registrada a su nombre el jueves.",
          history: "Buen alumno, pero esta vez no hay respaldo.",
          truth: false,
          why: "¡Mentira! No existe registro de comisión ese día y faltan prácticas."
        }
      ]
    },
    {
      name: "Erick Hernández Meza",
      group: "Grupo 5DV • CETis 58",
      photos: ["Erick.jpg", "Erick"],
      spritePalette: { skin: "#dfb08c", hair: "#231f1e", shirt: "#7c3aed", pants: "#1e293b" },
      svg: fallbackPortrait("#dfb08c", "#231f1e", "#ffffff", true, true, true),
      variants: [
        {
          stamps: 3,
          visual: "Asegura que se le acabó la tinta de su pluma justo antes de empezar cada práctica.",
          excuse: "Se me acabaron las plumas profe, por eso no pude hacer las prácticas 4 a 8.",
          notebook: {
            condition: "Incompleto",
            details: "Solo 3 sellos; las actividades 4 a 8 están vacías.",
            pattern: [1, 1, 1, 0, 0, 0, 0, 0]
          },
          prefecture: "Sin reportes especiales.",
          history: "Suele buscar excusas sencillas cuando se atrasa.",
          truth: false,
          why: "¡Mentira! Pudo haber pedido pluma o lápiz prestado; faltan 5 prácticas."
        },
        {
          stamps: 7,
          visual: "Entrega su cuaderno con la práctica 8 bien hecha y tinta uniforme.",
          excuse: "Ya terminé la práctica 8 profe; vengo por el último sello del parcial.",
          notebook: {
            condition: "Al corriente",
            details: "7 sellos previos y práctica 8 resuelta con claridad.",
            pattern: [1, 1, 1, 1, 1, 1, 1, 0]
          },
          prefecture: "Asistencia normal.",
          history: "Cuando entrega a tiempo, su trabajo cumple.",
          truth: true,
          why: "¡Verdad! La práctica 8 está terminada y sus sellos previos están en orden."
        }
      ]
    },
    {
      name: "Joseph García Leyva",
      group: "Grupo 5DV • CETis 58",
      photos: ["Joseph.jpg", "Joseph"],
      spritePalette: { skin: "#d6a17c", hair: "#181818", shirt: "#ea580c", pants: "#1e293b" },
      svg: fallbackPortrait("#d6a17c", "#181818", "#ffffff"),
      variants: [
        {
          stamps: 7,
          visual: "Presenta su cuaderno con la práctica 8 resuelta y anotación del laboratorio.",
          excuse: "Profe, terminamos la práctica en el laboratorio y me dijo que pasara hoy por el sello.",
          notebook: {
            condition: "Práctica completa",
            details: "7 sellos previos y práctica 8 terminada con desarrollo completo.",
            pattern: [1, 1, 1, 1, 1, 1, 1, 0]
          },
          prefecture: "Asistencia completa en el laboratorio.",
          history: "Cumple con sus prácticas de programación.",
          truth: true,
          why: "¡Verdad! La práctica está completa y su asistencia está confirmada."
        },
        {
          stamps: 5,
          visual: "Dice que un compañero le borró 3 sellos con un borrador.",
          excuse: "Un compañero me borró 3 sellos de tinta con borrador de migajón.",
          notebook: {
            condition: "Sin rastro de borrado",
            details: "El papel no muestra desgaste ni manchas por borrador en esas actividades.",
            pattern: [1, 1, 1, 1, 1, 0, 0, 0]
          },
          prefecture: "Sin incidencias reportadas.",
          history: "Normalmente no falla, pero esta historia no cuadra.",
          truth: false,
          why: "¡Mentira! No hay marcas de borrado en el papel ni faltaba tinta que se borre así."
        }
      ]
    },
    {
      name: "Mateo Silva Aguirre",
      group: "Grupo 5DV • CETis 58",
      photos: ["Mateo"],
      spritePalette: { skin: "#cfa07c", hair: "#211d1a", shirt: "#4f46e5", pants: "#1e293b" },
      svg: fallbackPortrait("#cfa07c", "#211d1a", "#ffffff"),
      variants: [
        {
          stamps: 4,
          visual: "Se pone nervioso cuando abres la página de la actividad 5.",
          excuse: "El viernes pasado usted me selló la actividad 5, pero la tinta se borró sola porque estaba húmeda.",
          notebook: {
            condition: "Sin marca de sello",
            details: "No hay tinta ni relieve de sello en la actividad 5; las 4 anteriores sí tienen sellos nítidos.",
            pattern: [1, 1, 1, 1, 0, 0, 0, 0]
          },
          prefecture: "Falta injustificada registrada el viernes pasado.",
          history: "Suele faltar los viernes.",
          truth: false,
          why: "¡Mentira! Faltó el viernes y no existe rastro del sello."
        },
        {
          stamps: 7,
          visual: "Entrega su cuaderno con calma y la práctica 8 ya resuelta.",
          excuse: "El jueves alcancé a terminar la práctica 8 pero ya estaba guardando el sello; vengo por él.",
          notebook: {
            condition: "Práctica completa",
            details: "7 sellos previos y práctica 8 resuelta con todos los pasos.",
            pattern: [1, 1, 1, 1, 1, 1, 1, 0]
          },
          prefecture: "Asistencia completa el jueves.",
          history: "Esta semana sí cumplió con sus actividades.",
          truth: true,
          why: "¡Verdad! Estuvo en clase y la práctica 8 está resuelta."
        }
      ]
    },
    {
      name: "Camila Torres Pineda",
      group: "Grupo 5DV • CETis 58",
      photos: ["Camila"],
      spritePalette: { skin: "#e0b191", hair: "#2b1b12", shirt: "#be185d", pants: "#1e293b" },
      svg: fallbackPortrait("#e0b191", "#2b1b12", "#ffffff"),
      variants: [
        {
          stamps: 7,
          visual: "Trae hojas engrapadas en orden.",
          excuse: "El miércoles olvidé mi cuaderno, entregué en hoja suelta y usted me dijo que hoy la pegara para el sello.",
          notebook: {
            condition: "Anotación confirmada",
            details: "Anotación tuya del miércoles: 'Entregó en hoja suelta - pendiente pegar'. Práctica 8 lista.",
            pattern: [1, 1, 1, 1, 1, 1, 1, 0]
          },
          prefecture: "Asistencia completa toda la semana.",
          history: "Muy ordenada en sus entregas.",
          truth: true,
          why: "¡Verdad! Tu nota del miércoles confirma que entregó a tiempo."
        },
        {
          stamps: 5,
          visual: "Dice haber entregado hoja suelta pero no hay nota ni hoja pegada.",
          excuse: "Entregué dos prácticas en hoja suelta la semana pasada y seguro se perdieron.",
          notebook: {
            condition: "Sin rastro",
            details: "Solo 5 sellos; no hay hoja pegada ni anotación previa en el cuaderno.",
            pattern: [1, 1, 1, 1, 1, 0, 0, 0]
          },
          prefecture: "Sin reportes de entrega alterna.",
          history: "Suele ser ordenada, pero esta vez no hay respaldo.",
          truth: false,
          why: "¡Mentira! No hay constancia de la entrega ni trabajo pegado."
        }
      ]
    },
    {
      name: "Alejandro Ruiz Beltrán",
      group: "Grupo 5DV • CETis 58",
      photos: ["Alejandro"],
      spritePalette: { skin: "#c48a66", hair: "#191919", shirt: "#0d9488", pants: "#1e293b" },
      svg: fallbackPortrait("#c48a66", "#191919", "#ffffff"),
      variants: [
        {
          stamps: 6,
          visual: "Las orillas del cuadernillo están húmedas por lluvia.",
          excuse: "Ayer me agarró la lluvia saliendo en el 5 y 10 y se mojaron las últimas hojas.",
          notebook: {
            condition: "Humedad de lluvia",
            details: "Tinta ligeramente corrida por agua, pero el procedimiento de las prácticas 7 y 8 se distingue completo.",
            pattern: [1, 1, 1, 1, 1, 1, 0, 0]
          },
          prefecture: "Ayer llovió fuerte en el horario de salida.",
          history: "Constante en sus entregas.",
          truth: true,
          why: "¡Verdad! El trabajo estaba realizado y la lluvia de ayer está verificada."
        },
        {
          stamps: 3,
          visual: "El cuaderno está completamente seco y las prácticas 4 a 8 ni siquiera se iniciaron.",
          excuse: "Por la lluvia de ayer no pude hacer las prácticas de toda la semana.",
          notebook: {
            condition: "Sin contestar",
            details: "Prácticas 4 a 8 vacías y libreta sin humedad.",
            pattern: [1, 1, 1, 0, 0, 0, 0, 0]
          },
          prefecture: "La lluvia ocurrió ayer al salir; el resto de la semana estuvo seco.",
          history: "A veces exagera el clima para justificar atrasos.",
          truth: false,
          why: "¡Mentira! Una lluvia de ayer no justifica tener 5 prácticas sin hacer."
        }
      ]
    }
  ],

  dificil: [
    {
      name: "Farid García Cereceres",
      group: "Grupo 5DV • CETis 58",
      photos: ["Farid.jpg", "Farid"],
      spritePalette: { skin: "#c88e6b", hair: "#1c1c1c", shirt: "#e11d48", pants: "#1e293b" },
      svg: fallbackPortrait("#c88e6b", "#1c1c1c", "#ffffff"),
      variants: [
        {
          stamps: 7,
          visual: "Habla con calma y dice que la práctica 8 se revisó el martes 17.",
          excuse: "La práctica 8 la terminamos el martes 17 y usted dijo que luego pasara por el sello.",
          notebook: {
            condition: "Fecha sospechosa",
            details: "Práctica 8 fechada el martes 17 con anotación en el margen.",
            pattern: [1, 1, 1, 1, 1, 1, 1, 0]
          },
          prefecture: "El martes 17 hubo suspensión oficial de clases en el calendario.",
          history: "A veces mezcla fechas cuando quiere ganar tiempo.",
          truth: false,
          why: "¡Mentira sutil! El martes 17 no hubo clases oficiales."
        },
        {
          stamps: 7,
          visual: "Trae su cuaderno con fecha de clase normal y práctica 8 bien resuelta.",
          excuse: "Resolví la práctica 8 en la clase del miércoles; aquí está lista para su revisión.",
          notebook: {
            condition: "Fecha válida",
            details: "7 sellos previos y práctica 8 resuelta con fecha del miércoles hábil.",
            pattern: [1, 1, 1, 1, 1, 1, 1, 0]
          },
          prefecture: "Clase impartida con normalidad el miércoles.",
          history: "Esta vez sí trae la fecha y práctica en orden.",
          truth: true,
          why: "¡Verdad! La fecha corresponde a una clase normal y la práctica está hecha."
        }
      ]
    },
    {
      name: "Javier Lambaren Valentin",
      group: "Grupo 5DV • CETis 58",
      photos: ["Javier.jpg", "Javier"],
      spritePalette: { skin: "#d29b76", hair: "#1f1d1b", shirt: "#2563eb", pants: "#1e293b" },
      svg: fallbackPortrait("#d29b76", "#1f1d1b", "#ffffff"),
      variants: [
        {
          stamps: 7,
          visual: "Entrega su cuadernillo y menciona el simulacro del viernes.",
          excuse: "El viernes hubo simulacro justo cuando revisaba y ya no me tocó sello en la práctica 8.",
          notebook: {
            condition: "Práctica completa",
            details: "7 sellos previos y práctica 8 completa y ordenada con fecha del viernes.",
            pattern: [1, 1, 1, 1, 1, 1, 1, 0]
          },
          prefecture: "Simulacro de evacuación registrado a esa hora el viernes.",
          history: "Constante y confiable.",
          truth: true,
          why: "¡Verdad! El simulacro interrumpió la revisión y su práctica está lista."
        },
        {
          stamps: 6,
          visual: "Muestra un justificante impreso indicando consulta el jueves.",
          excuse: "Tuve consulta el jueves por la tarde y por eso me faltan sellos.",
          notebook: {
            condition: "Incompleto",
            details: "Las prácticas 7 y 8 tienen errores de procedimiento y falta el sello.",
            pattern: [1, 1, 1, 1, 1, 1, 0, 0]
          },
          prefecture: "La fecha del justificante cae en fin de semana, no en jueves.",
          history: "Buen alumno, pero la fecha del comprobante no coincide.",
          truth: false,
          why: "¡Mentira sutil! La fecha del comprobante no corresponde al jueves."
        }
      ]
    },
    {
      name: "Cristian Ortiz Soledad",
      group: "Grupo 5DV • CETis 58",
      photos: ["Cristian.jpg", "Cristian"],
      spritePalette: { skin: "#d9a37e", hair: "#1b1a19", shirt: "#059669", pants: "#1e293b" },
      svg: fallbackPortrait("#d9a37e", "#1b1a19", "#ffffff"),
      variants: [
        {
          stamps: 7,
          visual: "Trae la práctica 8 con la fórmula corregida tras tu observación.",
          excuse: "Corregí la fórmula de la práctica 8 que usted me observó y rehice la tabla.",
          notebook: {
            condition: "Corregida",
            details: "Corrección limpia y resultado numérico de la práctica 8 ya correcto.",
            pattern: [1, 1, 1, 1, 1, 1, 1, 0]
          },
          prefecture: "Sin incidencias.",
          history: "Atiende las observaciones técnicas.",
          truth: true,
          why: "¡Verdad! Corrigió la fórmula y el cálculo quedó bien resuelto."
        },
        {
          stamps: 7,
          visual: "Entrega 7 sellos y una hoja pegada con cinta.",
          excuse: "Se zafó la hoja de la práctica 8 por el espiral y la pegué de nuevo.",
          notebook: {
            condition: "Papel distinto",
            details: "El tipo de rayado y margen de esa hoja no coincide con el resto del cuadernillo.",
            pattern: [1, 1, 1, 1, 1, 1, 1, 0]
          },
          prefecture: "Sin reportes.",
          history: "Buen alumno, pero intentó colar una hoja distinta.",
          truth: false,
          why: "¡Mentira sutil! La hoja pegada proviene de otra libreta distinta."
        }
      ]
    },
    {
      name: "Erick Hernández Meza",
      group: "Grupo 5DV • CETis 58",
      photos: ["Erick.jpg", "Erick"],
      spritePalette: { skin: "#dfb08c", hair: "#231f1e", shirt: "#7c3aed", pants: "#1e293b" },
      svg: fallbackPortrait("#dfb08c", "#231f1e", "#ffffff", true, true, true),
      variants: [
        {
          stamps: 7,
          visual: "Abre el cuadernillo en la práctica 8 con datos escritos.",
          excuse: "Resolví la práctica en casa con los datos dictados el miércoles.",
          notebook: {
            condition: "Datos distintos",
            details: "Usó los datos del turno matutino en lugar de los dictados en tu grupo.",
            pattern: [1, 1, 1, 1, 1, 1, 1, 0]
          },
          prefecture: "Asistencia normal.",
          history: "Conoce alumnos del turno matutino.",
          truth: false,
          why: "¡Mentira sutil! Los datos corresponden al turno matutino, no al vespertino."
        },
        {
          stamps: 7,
          visual: "Trae la práctica 8 resuelta con los datos exactos del turno vespertino.",
          excuse: "Ya terminé la práctica 8 con los datos del grupo; vengo por el último sello.",
          notebook: {
            condition: "Datos correctos",
            details: "7 sellos previos y práctica 8 resuelta con los datos dictados en clase.",
            pattern: [1, 1, 1, 1, 1, 1, 1, 0]
          },
          prefecture: "Asistencia normal.",
          history: "Esta vez sí revisó bien los datos del grupo.",
          truth: true,
          why: "¡Verdad! Los datos y la solución corresponden al grupo."
        }
      ]
    },
    {
      name: "Joseph García Leyva",
      group: "Grupo 5DV • CETis 58",
      photos: ["Joseph.jpg", "Joseph"],
      spritePalette: { skin: "#d6a17c", hair: "#181818", shirt: "#ea580c", pants: "#1e293b" },
      svg: fallbackPortrait("#d6a17c", "#181818", "#ffffff"),
      variants: [
        {
          stamps: 7,
          visual: "Trae dos cuadernillos: uno lleno y otro de continuación.",
          excuse: "Se me llenó el primer cuadernillo en la práctica 6 y seguí en este.",
          notebook: {
            condition: "Continuidad clara",
            details: "Primer cuaderno con sellos previos y continuación con la misma letra y fechas.",
            pattern: [1, 1, 1, 1, 1, 1, 1, 0]
          },
          prefecture: "Sin reportes.",
          history: "Toma apuntes extensos.",
          truth: true,
          why: "¡Verdad! Ambos cuadernos tienen continuidad real en letra, fechas y sellos."
        },
        {
          stamps: 5,
          visual: "Dice tener un segundo cuaderno con el resto de prácticas, pero no lo trajo.",
          excuse: "Las prácticas 6, 7 y 8 las hice en otro cuaderno que dejé en mi casa.",
          notebook: {
            condition: "Sin evidencia física",
            details: "Solo muestra un cuaderno con 5 sellos; no presenta el segundo cuaderno.",
            pattern: [1, 1, 1, 1, 1, 0, 0, 0]
          },
          prefecture: "Sin reportes.",
          history: "Suele escribir mucho, pero sin el cuaderno no se puede validar.",
          truth: false,
          why: "¡Mentira sutil! No presentó el cuaderno donde supuestamente están las prácticas."
        }
      ]
    },
    {
      name: "Leonardo Chávez Ibarra",
      group: "Grupo 5DV • CETis 58",
      photos: ["Leonardo"],
      spritePalette: { skin: "#d4a07b", hair: "#1a1918", shirt: "#16a34a", pants: "#1e293b" },
      svg: fallbackPortrait("#d4a07b", "#1a1918", "#ffffff"),
      variants: [
        {
          stamps: 7,
          visual: "Habla con calma y trae 7 de 8 sellos.",
          excuse: "La práctica 8 la revisamos el martes 17 y usted dijo que luego ponía el sello.",
          notebook: {
            condition: "Fecha sospechosa",
            details: "Práctica 8 fechada el martes 17 con marca en el margen.",
            pattern: [1, 1, 1, 1, 1, 1, 1, 0]
          },
          prefecture: "El martes 17 hubo suspensión oficial de clases en el calendario.",
          history: "Buen promedio, pero la fecha no cuadra.",
          truth: false,
          why: "¡Mentira sutil! El martes 17 no hubo clases oficiales."
        },
        {
          stamps: 7,
          visual: "Trae su cuaderno con fecha hábil y el procedimiento de la práctica 8 resuelto.",
          excuse: "La práctica 8 la terminé en la clase regular y trae la fecha del día hábil; vengo por el sello.",
          notebook: {
            condition: "Fecha válida",
            details: "7 sellos previos y práctica 8 bien desarrollada en fecha de clase ordinaria.",
            pattern: [1, 1, 1, 1, 1, 1, 1, 0]
          },
          prefecture: "Clase ordinaria impartida sin suspensión ese día.",
          history: "Alumno constante y preciso.",
          truth: true,
          why: "¡Verdad! La fecha corresponde a una clase ordinaria y el trabajo está completo."
        }
      ]
    },
    {
      name: "Natalia Espinoza Mora",
      group: "Grupo 5DV • CETis 58",
      photos: ["Natalia"],
      spritePalette: { skin: "#e1b393", hair: "#2b1c14", shirt: "#9333ea", pants: "#1e293b" },
      svg: fallbackPortrait("#e1b393", "#2b1c14", "#ffffff"),
      variants: [
        {
          stamps: 7,
          visual: "Entrega su cuadernillo sin rodeos.",
          excuse: "El viernes hubo simulacro justo cuando tocaba mi fila y ya no alcanzó el tiempo.",
          notebook: {
            condition: "Práctica completa",
            details: "7 sellos previos y práctica 8 completa y ordenada con fecha del viernes.",
            pattern: [1, 1, 1, 1, 1, 1, 1, 0]
          },
          prefecture: "Simulacro de evacuación registrado a esa hora el viernes.",
          history: "Constante y confiable.",
          truth: true,
          why: "¡Verdad! El simulacro interrumpió la revisión y su práctica está lista."
        },
        {
          stamps: 6,
          visual: "Dice que hubo simulacro el lunes a primera hora pero su cuaderno tiene errores en la 7 y 8.",
          excuse: "El lunes hubo simulacro y por eso me faltan dos sellos.",
          notebook: {
            condition: "Errores de cálculo",
            details: "Las prácticas 7 y 8 tienen errores claros y no están terminadas.",
            pattern: [1, 1, 1, 1, 1, 1, 0, 0]
          },
          prefecture: "El simulacro fue el viernes, no el lunes.",
          history: "Muy buen promedio, pero esta vez no cuadra el día ni las prácticas.",
          truth: false,
          why: "¡Mentira sutil! El simulacro fue el viernes y las prácticas 7 y 8 están incompletas."
        }
      ]
    },
    {
      name: "Emiliano Pacheco Soto",
      group: "Grupo 5DV • CETis 58",
      photos: ["Emiliano"],
      spritePalette: { skin: "#c8916d", hair: "#1b1b1b", shirt: "#d97706", pants: "#1e293b" },
      svg: fallbackPortrait("#c8916d", "#1b1b1b", "#ffffff"),
      variants: [
        {
          stamps: 6,
          visual: "Muestra un justificante impreso con seguridad.",
          excuse: "Tuve consulta dental el jueves por la tarde y por eso no entregué.",
          notebook: {
            condition: "Incompleto",
            details: "Las prácticas 7 y 8 tienen errores de procedimiento y falta el sello.",
            pattern: [1, 1, 1, 1, 1, 1, 0, 0]
          },
          prefecture: "La fecha del justificante cae en fin de semana, no en jueves.",
          history: "Historial regular.",
          truth: false,
          why: "¡Mentira sutil! La fecha del comprobante no corresponde al jueves."
        },
        {
          stamps: 7,
          visual: "Trae comprobante válido de cita médica de ayer y la práctica 8 resuelta.",
          excuse: "Ayer tuve consulta médica con comprobante en orden; aquí está la práctica 8 hecha.",
          notebook: {
            condition: "Práctica completa",
            details: "7 sellos previos y práctica 8 resuelta con limpieza.",
            pattern: [1, 1, 1, 1, 1, 1, 1, 0]
          },
          prefecture: "Comprobante médico válido correspondiente a ayer.",
          history: "Cumplió con su práctica pendiente.",
          truth: true,
          why: "¡Verdad! El comprobante es válido y la práctica 8 está terminada."
        }
      ]
    }
  ]
};
