export const FORMAT_GENERAL = {
  header: {
    table: {
      widths: ['*'],
    },
    title: {
      color: 'gray',
      fontSize: 14,
      bold: true,
      alignment: 'center',
      margin: [0, 15],
    },
  },

  title: {
    fontSize: 18,
    bold: true,
    alignment: 'center',
    margin: [0, 0, 0, 20],
  },

  section: {
    horario_evento: [
      {
        colSpan: 2,
        text: 'FECHA',
        alignment: 'center',
        bold: true,
      },
      '',
      {
        text: 'HORA',
        alignment: 'center',
        bold: true,
      },
    ],
    convocado: [
      {
        border: [true, true, true, false],
        colSpan: 3,
        text: 'CONVOCADO POR:',
        bold: true,
      },
      '',
      '',
    ],
    participantes: {
      contenido: [
        [
          {
            colSpan: 3,
            text: 'PARTICIPANTES:',
            bold: true,
          },
          '',
          '',
        ],
        [
          {
            text: 'LÍNEA',
            bold: true,
            alignment: 'center',
          },
          {
            colSpan: 2,
            text: 'NOMBRES Y APELLIDOS',
            bold: true,
            alignment: 'center',
          },
          '',
        ],
      ],
    },
    compromiso: [
      {
        colSpan: 2,
        border: [true, true, false, false],
        text: 'COMPROMISO DE LA REUNIÓN:',
        bold: true,
      },
      '',
    ],
    detalle_compromiso: [
      {
        colSpan: 4,
        text: 'DETALLE DEL COMPROMISO',
        bold: true,
        alignment: 'center',
      },
      '',
      '',
      '',
    ],
  },

  styles: {
    tableContent: {
      margin: [0, 15, 0, 15],
    },
    tableHeader: {
      margin: [50, 15],
    },
  },
};
