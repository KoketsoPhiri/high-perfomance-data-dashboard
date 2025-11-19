import { NextRequest, NextResponse } from 'next/server';
import axios from 'axios';
import { ApiResponse } from '@/interfaces'; // Assuming interfaces are reachable via alias or relative path

// Use 127.0.0.1 for server-to-server communication to avoid 'localhost refused to connect' issues
const EXTERNAL_PHP_API_URL = 'http://127.0.0.1:8080/api/data.php';

// The GET function handles all incoming GET requests to /api/items
export async function GET(request: NextRequest) {
  // Extract search parameters (limit and offset) from the request URL
  const searchParams = request.nextUrl.searchParams;
  const limit = searchParams.get('limit') || '50';
  const offset = searchParams.get('offset') || '0';

  try {
    const phpUrl = `${EXTERNAL_PHP_API_URL}?limit=${limit}&offset=${offset}`;
    
    // Server-side call to the external PHP API
    const { data } = await axios.get<ApiResponse>(phpUrl);

    // Respond with the data using Next.js's native NextResponse/Response
    return NextResponse.json(data, { status: 200 });

  } catch (error) {
    console.error('Error fetching data from PHP API:', error);
    
    // Return an internal server error response
    return NextResponse.json(
      { error: 'Failed to fetch data from the external source. Please verify that the PHP server is running on port 8080 and is accessible via 127.0.0.1.' },
      { status: 500 }
    );
  }
}
// Note: Other methods (POST, PUT, DELETE) would be exported here if needed.