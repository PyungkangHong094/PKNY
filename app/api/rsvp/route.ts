import { NextResponse } from "next/server";

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { name, side, meal, count, privacy } = body;

        // Mock Google Sheet API URL (Placeholder)
        const GOOGLE_SHEET_API_URL = "https://script.google.com/macros/s/AKfycbx.../exec"; // Replace with real URL

        console.log("--------------------------------------------------");
        console.log("💌 [New RSVP Received]");
        console.log(`👤 Name: ${name}`);
        console.log(`🎎 Side: ${side === 'groom' ? '신랑측' : '신부측'}`);
        console.log(`👥 Count: ${count}명`);
        console.log(`🍚 Meal: ${meal ? '식사함' : '식사안함'}`);
        console.log(`✅ Privacy: ${privacy ? '동의함' : '미동의'}`);
        console.log(`🔗 Target: ${GOOGLE_SHEET_API_URL}`);
        console.log("--------------------------------------------------");

        // Simulate network delay
        await new Promise((resolve) => setTimeout(resolve, 1000));

        // In a real implementation:
        // await fetch(GOOGLE_SHEET_API_URL, { 
        //    method: 'POST', 
        //    body: JSON.stringify(body) 
        // });

        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json({ success: false, error: "Failed to submit RSVP" }, { status: 500 });
    }
}
