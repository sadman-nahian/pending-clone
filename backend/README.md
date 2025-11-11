# Backend API Documentation

## Documentation

### How to start the backend server:
Go to the project folder and run `npm install` to install dependencies. Then navigate to the backend folder by running `cd backend`. Finally, start the server with `npm run server`.







---

## Event Routes

- **GET http://localhost:3303/events/list**  
  Fetch all events  

- **POST http://localhost:3303/events/list**  
  Create a new event  
  **Body:** `{ host_id, event_id, event_name, event_times, event_location }`

- **DELETE http://localhost:3303/event/:event_id**  
  Delete an event and all its responses  
  **URL Param:** `event_id`

---

## Response Routes

- **POST http://localhost:3303/event/create**  
  Add a guest response  
  **Body:** `{ host_id, event_id, guest_name, guest_response, guest_email, vip_flag }`

- **GET http://localhost:3303/event/all**  
  Get all responses

- **GET http://localhost:3303/event/:event_id**  
  Get all responses for a particular event  
  **URL Param:** `event_id`

- **GET http://localhost:3303/event/user/:host_id**  
  Get all responses for a particular host  
  **URL Param:** `host_id`

---
### Table: `event_guests`
Stores guest-related information for each event.

```sql
CREATE TABLE event_guests (
  event_id TEXT,           -- Event identifier (links to events table)
  guest_emails TEXT[],     -- List of guest emails
  preferred_guest TEXT[],  -- List of preferred guests
  topmost_guest TEXT[]     -- List of topmost guests
);
```

## Notes
- All POST requests require `Content-Type: application/json`.
- DELETE removes the event **and all associated responses**.
- Backend uses PostgreSQL for data storage.
