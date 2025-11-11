import sql from './configs/db.js';

const test = async () => {
  try {
    // 1. Insert a new response into responseTable
    await sql`
      INSERT INTO responseTable (host_id, event_id, guest_name, guest_response, guest_email, vip_flag)
      VALUES ('host1', 'event101', 'Alice Green', 'sat(9am-1pm)', 'alice@mail.com', 1)
    `;
    console.log("✅ Inserted response");

    
    // 3. Retrieve all responses
    const responses = await sql`SELECT * FROM responseTable`;
    console.log("📌 Retrieved responses:");
    console.log(responses);

   

  } catch (e) {
    console.error(`DB error: ${e.message}`);
  }
};

test();
