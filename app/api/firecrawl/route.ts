import { NextResponse } from "next/server"

export async function POST(req: Request) {
  try {
    const { query, limit = 10 } = await req.json()

    if (!query) {
      return NextResponse.json({ error: "Query is required" }, { status: 400 })
    }

    const response = await fetch("https://api.firecrawl.dev/v2/search", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.FIRECRAWL_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        query: query,
        sources: ["web", "news"],
        limit: limit,
        scrapeOptions: {
          onlyMainContent: true,
          parsers: ["pdf"],
          formats: ["markdown"]
        }
      })
    })

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error("Firecrawl API Error:", error)
    return NextResponse.json({ error: "Failed to fetch from Firecrawl" }, { status: 500 })
  }
}
