    export const APP_META = {
  "title": "StayFlow Hotel, Resort & Banquet PMS + CRM",
  "subtitle": "Full-Stack Hospitality Management Suite \u2014 Room Rack, Reservations, Folio Billing & Banquet Events",
  "brand": "StayFlow",
  "accent": "violet",
  "accentHex": "#7c3aed",
  "stack": "React 18 \u2022 Node.js \u2022 Express"
};

    export const KPI_CARDS = [
  {
    "label": "Current Occupancy",
    "value": "86.5%",
    "delta": "+11.2%"
  },
  {
    "label": "Average Daily Rate (ADR)",
    "value": "\u20b97,850",
    "delta": "+\u20b9650"
  },
  {
    "label": "RevPAR",
    "value": "\u20b96,790",
    "delta": "+14.8%"
  },
  {
    "label": "Upcoming Banquet Events",
    "value": "9",
    "delta": "+3"
  }
];

    export const REVENUE_SERIES = [
  {
    "month": "Jul",
    "value": 42
  },
  {
    "month": "Aug",
    "value": 48
  },
  {
    "month": "Sep",
    "value": 51
  },
  {
    "month": "Oct",
    "value": 64
  },
  {
    "month": "Nov",
    "value": 76
  },
  {
    "month": "Dec",
    "value": 89
  }
];

    export const MODULES = [
  {
    "key": "reservations",
    "label": "Guest Reservations",
    "singular": "Reservation",
    "endpoint": "/api/reservations",
    "fields": [
      {
        "name": "booking_id",
        "label": "Booking ID",
        "type": "text",
        "primary": true
      },
      {
        "name": "guest_name",
        "label": "Guest Name",
        "type": "text",
        "primary": true
      },
      {
        "name": "room_type",
        "label": "Room Category",
        "type": "select",
        "options": [
          "Presidential Suite",
          "Pool Villa",
          "Deluxe King",
          "Executive Twin"
        ],
        "default": "Deluxe King"
      },
      {
        "name": "checkin_date",
        "label": "Check-In",
        "type": "date"
      },
      {
        "name": "total_amount",
        "label": "Total (INR)",
        "type": "number"
      },
      {
        "name": "status",
        "label": "Status",
        "type": "select",
        "options": [
          "Confirmed",
          "Occupied",
          "Completed",
          "Cancelled"
        ],
        "default": "Confirmed"
      }
    ],
    "seed": [
      {
        "id": 1,
        "booking_id": "SF-BK-501",
        "guest_name": "Kunal & Riya Kapoor",
        "room_type": "Pool Villa",
        "checkin_date": "2026-12-17",
        "total_amount": 48000,
        "status": "Occupied"
      },
      {
        "id": 2,
        "booking_id": "SF-BK-502",
        "guest_name": "David Miller",
        "room_type": "Presidential Suite",
        "checkin_date": "2026-12-18",
        "total_amount": 72000,
        "status": "Confirmed"
      },
      {
        "id": 3,
        "booking_id": "SF-BK-503",
        "guest_name": "Sanjay Bhatia",
        "room_type": "Deluxe King",
        "checkin_date": "2026-12-16",
        "total_amount": 16500,
        "status": "Completed"
      }
    ]
  },
  {
    "key": "rooms",
    "label": "Live Room Rack",
    "singular": "Room",
    "endpoint": "/api/rooms",
    "fields": [
      {
        "name": "room_no",
        "label": "Room #",
        "type": "text",
        "primary": true
      },
      {
        "name": "category",
        "label": "Category",
        "type": "text"
      },
      {
        "name": "floor",
        "label": "Floor",
        "type": "text"
      },
      {
        "name": "tariff",
        "label": "Tariff/Night (INR)",
        "type": "number"
      },
      {
        "name": "status",
        "label": "Status",
        "type": "select",
        "options": [
          "Occupied",
          "Active",
          "Pending"
        ],
        "default": "Active"
      }
    ],
    "seed": [
      {
        "id": 1,
        "room_no": "VILLA-01",
        "category": "Pool Villa",
        "floor": "Garden Wing",
        "tariff": 16000,
        "status": "Occupied"
      },
      {
        "id": 2,
        "room_no": "SUITE-401",
        "category": "Presidential Suite",
        "floor": "4th Floor",
        "tariff": 24000,
        "status": "Active"
      },
      {
        "id": 3,
        "room_no": "DLX-204",
        "category": "Deluxe King",
        "floor": "2nd Floor",
        "tariff": 7500,
        "status": "Pending"
      }
    ]
  },
  {
    "key": "banquets",
    "label": "Banquet & Event CRM",
    "singular": "Banquet Event",
    "endpoint": "/api/banquets",
    "fields": [
      {
        "name": "event_code",
        "label": "Event ID",
        "type": "text",
        "primary": true
      },
      {
        "name": "client_name",
        "label": "Client / Host",
        "type": "text",
        "primary": true
      },
      {
        "name": "hall",
        "label": "Venue / Hall",
        "type": "select",
        "options": [
          "Grand Ballroom",
          "Emerald Lawn",
          "Boardroom A",
          "Rooftop Terrace"
        ],
        "default": "Grand Ballroom"
      },
      {
        "name": "pax",
        "label": "Guests (Pax)",
        "type": "number"
      },
      {
        "name": "status",
        "label": "Status",
        "type": "select",
        "options": [
          "Confirmed",
          "Pending",
          "Completed"
        ],
        "default": "Confirmed"
      }
    ],
    "seed": [
      {
        "id": 1,
        "event_code": "BNQ-301",
        "client_name": "Mehta Wedding Reception",
        "hall": "Grand Ballroom",
        "pax": 450,
        "status": "Confirmed"
      },
      {
        "id": 2,
        "event_code": "BNQ-302",
        "client_name": "TechCorp Annual Offsite",
        "hall": "Emerald Lawn",
        "pax": 180,
        "status": "Pending"
      }
    ]
  },
  {
    "key": "housekeeping",
    "label": "Housekeeping Tasks",
    "singular": "Housekeeping Task",
    "endpoint": "/api/housekeeping",
    "fields": [
      {
        "name": "room_no",
        "label": "Room #",
        "type": "text",
        "primary": true
      },
      {
        "name": "task_type",
        "label": "Task",
        "type": "select",
        "options": [
          "Turnover Clean",
          "Deep Sanitize",
          "Minibar Refill",
          "Linen Change"
        ],
        "default": "Turnover Clean"
      },
      {
        "name": "assignee",
        "label": "Staff",
        "type": "text"
      },
      {
        "name": "status",
        "label": "Status",
        "type": "select",
        "options": [
          "Pending",
          "In Progress",
          "Completed"
        ],
        "default": "In Progress"
      }
    ],
    "seed": [
      {
        "id": 1,
        "room_no": "DLX-204",
        "task_type": "Turnover Clean",
        "assignee": "Ramesh K.",
        "status": "In Progress"
      },
      {
        "id": 2,
        "room_no": "SUITE-401",
        "task_type": "Minibar Refill",
        "assignee": "Savita M.",
        "status": "Completed"
      }
    ]
  }
];
