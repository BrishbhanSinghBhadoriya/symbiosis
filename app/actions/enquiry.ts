'use server';

import clientPromise from '@/lib/mongodb';

export async function submitEnquiry(formData: {
  name: string;
  email: string;
  phone: string;
  state: string;
  course: string;
  university?: string;
  campaign?: string;
}) {
  try {
    // 1. Save to MongoDB
    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB);
    const collection = db.collection(process.env.MONGODB_COLLECTION || 'leads');

    const leadData = {
      ...formData,
      createdAt: new Date(),
      source: 'Website Enquiry Popup',
    };

    await collection.insertOne(leadData);

    // 2. Send to CRM (NeoDove)
    const crmEndpoint = process.env.API_ENDPOINT;
    if (crmEndpoint) {
      // NeoDove usually expects data in a specific format. 
      // Adjusting fields based on common CRM requirements.
      const crmData = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        state: formData.state,
        course: formData.course,
        university: formData.university || '',
        campaign: formData.campaign || '',
        source: 'Website Enquiry Popup',
      };

      try {
        await fetch(crmEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(crmData),
        });
      } catch (crmError) {
        console.error('CRM Submission Error:', crmError);
        // We don't throw here to ensure the user gets a success message if DB save worked
      }
    }

    return { success: true, message: 'Enquiry submitted successfully!' };
  } catch (error) {
    console.error('Submission Error:', error);
    return { success: false, message: 'Something went wrong. Please try again.' };
  }
}
