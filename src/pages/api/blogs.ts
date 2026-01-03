import type { APIRoute } from 'astro'

const API_URL = import.meta.env.PUBLIC_API_URL || 'http://localhost:5000/api'

export const GET: APIRoute = async ({ url }) => {
  const page = url.searchParams.get('page') || '1'
  const limit = url.searchParams.get('limit') || '10'
  const published = url.searchParams.get('published') || 'true'

  try {
    const response = await fetch(
      `${API_URL}/blogs?page=${page}&limit=${limit}&published=${published}`
    )
    const data = await response.json()

    return new Response(JSON.stringify(data), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    })
  } catch (error) {
    return new Response(
      JSON.stringify({ success: false, error: 'Failed to fetch blogs' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    )
  }
}

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json()

    const response = await fetch(`${API_URL}/blogs`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
    const data = await response.json()

    return new Response(JSON.stringify(data), {
      status: response.ok ? 201 : 400,
      headers: { 'Content-Type': 'application/json' },
    })
  } catch (error) {
    return new Response(
      JSON.stringify({ success: false, error: 'Failed to create blog' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    )
  }
}
