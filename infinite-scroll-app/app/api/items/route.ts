import { NextResponse } from 'next/server';
import axios from 'axios';

const PHP_API_URL = 'http://127.0.0.1:8080/api/data.php';

export async function GET(req: Request) {
  const url = new URL(req.url);
  const limit = url.searchParams.get('limit') || '50';
  const offset = url.searchParams.get('offset') || '0';

  try {
    const { data } = await axios.get(PHP_API_URL, {
      params: { limit, offset },
      timeout: 5000,
    });

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch data from PHP API' },
      { status: 500 }
    );
  }
}
