"use server";
import Airtable from "airtable";

export async function submitRSVP(formData: FormData) {
  const name = formData.get("name") as string || "";
  const email = formData.get("email") as string;

  if (!email) throw new Error("Email is required");

  if (!process.env.AIRTABLE_API_KEY || !process.env.AIRTABLE_BASE_ID || !process.env.AIRTABLE_TABLE_NAME) {
    throw new Error("Airtable environment variables are missing");
  }

  try {
    const base = new Airtable({ apiKey: process.env.AIRTABLE_API_KEY }).base(
      process.env.AIRTABLE_BASE_ID
    );

    await base(process.env.AIRTABLE_TABLE_NAME).create([
      {
        fields: {
          Name: name,
          Email: email,
          SubmittedAt: new Date().toISOString(),
        },
      },
    ]);

    console.log("RSVP submitted:", email);

  } catch (err: any) {
    console.error("RSVP submission error:", err);
    throw new Error(`RSVP failed: ${err.message}`); // <-- include real error
  }
}
