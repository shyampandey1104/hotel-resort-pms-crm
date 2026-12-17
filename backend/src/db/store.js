    import fs from 'fs';
    import path from 'path';
    import { fileURLToPath } from 'url';

    const __dirname = path.dirname(fileURLToPath(import.meta.url));
    const DB_FILE = path.join(__dirname, 'data.json');

    const INITIAL_SEED = {
  "reservations": [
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
  ],
  "rooms": [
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
  ],
  "banquets": [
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
  ],
  "housekeeping": [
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
};

    export function loadStore() {
      if (!fs.existsSync(DB_FILE)) {
        fs.writeFileSync(DB_FILE, JSON.stringify(INITIAL_SEED, null, 2));
        return structuredClone(INITIAL_SEED);
      }
      return JSON.parse(fs.readFileSync(DB_FILE, 'utf-8'));
    }

    export function saveStore(data) {
      fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
    }
