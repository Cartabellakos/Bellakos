/* =====================================================================
   HORARIO DE ATENCIÓN DE BELLAKO'S
   Este es el único archivo que necesitas editar para cambiar el horario.
   Después de editarlo, guarda ("Commit changes") y espera 1 o 2 minutos.

   - Las horas van en formato de 24 horas y entre comillas:
       '18:00' = 6:00 pm      '23:30' = 11:30 pm      '16:00' = 4:00 pm
   - Cada línea termina con coma, menos la última de cada bloque.
   - No borres las llaves { }, los corchetes [ ] ni las comillas.
   ===================================================================== */

window.HORARIO_CONFIG = {

  /* 1) HORARIO HABITUAL DE CADA DÍA
        ['abre','cierra']  = ese día se atiende en ese horario
        null               = ese día NO se atiende */
  semana: {
    lunes:     null,
    martes:    ['18:00', '23:30'],
    miércoles: ['18:00', '23:30'],
    jueves:    ['18:00', '23:30'],
    viernes:   ['18:00', '23:30'],
    sábado:    ['18:00', '23:30'],
    domingo:   ['18:00', '23:30']
  },

  /* 2) FECHAS ESPECIALES (descansos o cambios de horario en un día puntual)
        La fecha se escribe así: 'AAAA-MM-DD'  (año-mes-día)
        Para descansar ese día:      { fecha: '2026-12-24', cerrado: true },
        Para un horario distinto:    { fecha: '2026-12-31', abre: '16:00', cierra: '22:00' },
        Si quieres explicar el motivo, agrega:  nota: 'Texto que verá el cliente'
        Cuando la fecha ya pasó, puedes borrar la línea (no pasa nada si la dejas). */
  excepciones: [
    { fecha: '2026-12-21', abre: '18:00', cierra: '23:30' },   /* lunes 21 de diciembre: hoy abrimos */
    { fecha: '2026-12-24', cerrado: true }
    /* Ejemplos (quita los símbolos de comentario para usarlos):
    ,{ fecha: '2026-12-31', abre: '16:00', cierra: '22:00', nota: 'Horario especial de fin de año' }
    ,{ fecha: '2027-01-01', cerrado: true, nota: 'Descansamos por Año Nuevo' }
    */
  ]
};
