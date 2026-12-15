// Pedidos de prueba en JS para 'Relatos de Papel'

export const ordersMock = [
  {
    "id": "RP-1045",
    "userId": "u-001",
    "date": "2026-12-10T15:20:00-05:00",
    "status": "preparando",
    "items": [
      {
        "bookId": "RP-002",
        "quantity": 1,
        "unitPrice": 21.0
      },
      {
        "bookId": "RP-003",
        "quantity": 2,
        "unitPrice": 12.9
      }
    ],
    "subtotal": 46.8,
    "shipping": 3.5,
    "total": 50.3,
    "currency": "USD"
  },
  {
    "id": "RP-0987",
    "userId": "u-001",
    "date": "2026-11-28T10:05:00-05:00",
    "status": "en_camino",
    "items": [
      {
        "bookId": "RP-005",
        "quantity": 1,
        "unitPrice": 19.9
      }
    ],
    "subtotal": 19.9,
    "shipping": 3.5,
    "total": 23.4,
    "currency": "USD"
  },
  {
    "id": "RP-0912",
    "userId": "u-001",
    "date": "2026-11-14T18:40:00-05:00",
    "status": "entregado",
    "items": [
      {
        "bookId": "RP-001",
        "quantity": 1,
        "unitPrice": 18.5
      },
      {
        "bookId": "RP-008",
        "quantity": 1,
        "unitPrice": 15.4
      }
    ],
    "subtotal": 33.9,
    "shipping": 3.5,
    "total": 37.4,
    "currency": "USD"
  },
  {
    "id": "RP-0856",
    "userId": "u-001",
    "date": "2026-11-02T09:15:00-05:00",
    "status": "entregado",
    "items": [
      {
        "bookId": "RP-004",
        "quantity": 2,
        "unitPrice": 14.75
      },
      {
        "bookId": "RP-007",
        "quantity": 1,
        "unitPrice": 17.25
      },
      {
        "bookId": "RP-011",
        "quantity": 1,
        "unitPrice": 11.5
      }
    ],
    "subtotal": 58.25,
    "shipping": 3.5,
    "total": 61.75,
    "currency": "USD"
  },
  {
    "id": "RP-0790",
    "userId": "u-001",
    "date": "2026-10-19T20:30:00-05:00",
    "status": "entregado",
    "items": [
      {
        "bookId": "RP-006",
        "quantity": 1,
        "unitPrice": 16.0
      }
    ],
    "subtotal": 16.0,
    "shipping": 3.5,
    "total": 19.5,
    "currency": "USD"
  },
  {
    "id": "RP-0712",
    "userId": "u-001",
    "date": "2026-09-30T12:00:00-05:00",
    "status": "entregado",
    "items": [
      {
        "bookId": "RP-010",
        "quantity": 1,
        "unitPrice": 13.8
      }
    ],
    "subtotal": 13.8,
    "shipping": 3.5,
    "total": 17.3,
    "currency": "USD"
  },
  {
    "id": "RP-1002",
    "userId": "u-002",
    "date": "2026-12-01T11:11:00-05:00",
    "status": "entregado",
    "items": [
      {
        "bookId": "RP-009",
        "quantity": 1,
        "unitPrice": 20.5
      }
    ],
    "subtotal": 20.5,
    "shipping": 3.5,
    "total": 24.0,
    "currency": "USD"
  }
];

export const usersMock = [
  {
    "id": "u-001",
    "nombre": "Carlos Mendoza",
    "email": "carlos.mendoza@relatosdepapel.ec",
    "rol": "Lector Registrado",
    "ciudad": "Quito, Ecuador",
    "miembroDesde": "2025-03-15"
  },
  {
    "id": "u-002",
    "nombre": "Valeria Paredes",
    "email": "valeria.paredes@relatosdepapel.ec",
    "rol": "Lector Registrado",
    "ciudad": "Guayaquil, Ecuador",
    "miembroDesde": "2025-07-20"
  }
];

export default ordersMock;
