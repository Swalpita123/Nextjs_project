// // actions.ts
// "use server";

// import Airtable from "airtable";

// interface RSVPData {
//   name: string;
//   email: string;
// }

// export async function submitRSVP(formData: FormData) {
//   const name = formData.get("name") as string;
//   const email = formData.get("email") as string;

//   if (!email) throw new Error("Email is required");

//   try {
//     const base = new Airtable({ apiKey: process.env.AIRTABLE_API_KEY! }).base(
//       process.env.AIRTABLE_BASE_ID!
//     );

//     await base(process.env.AIRTABLE_TABLE_NAME!).create([
//       {
//         fields: {
//           Name: name,
//           Email: email,
//           SubmittedAt: new Date().toISOString(),
//         },
//       },
//     ]);

//     console.log("RSVP submitted:", email);
//   } catch (err) {
//     console.error("RSVP submission error:", err);
//     throw new Error("Failed to submit RSVP");
//   }
// }
// /app/actions/rsvp.ts
"use server";

export async function submitRSVP(formData: FormData) {
  const email = formData.get("email");
  console.log("RSVP email:", email);
  // Call Airtable here
}
