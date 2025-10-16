import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    // API key'i environment variable'dan al
    const apiKey = process.env.METAL_PRICE_API_KEY;
    
    // Eğer API key yoksa, hata döndür
    if (!apiKey) {
      return NextResponse.json(
        { error: 'API key not configured' },
        { status: 500 }
      );
    }

    // Metal kodları: XAU (altın), XAG (gümüş)
    // Not: Diğer metaller (ZNC, XCU vb.) ücretli plan gerektiriyor
    const metals = 'XAU,XAG';
    const base = 'USD';

    // metalpriceapi.com API'sini çağır
    const response = await fetch(
      `https://api.metalpriceapi.com/v1/latest?api_key=${apiKey}&base=${base}&currencies=${metals}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );

    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`);
    }

    const data = await response.json();

    console.log('API Response:', JSON.stringify(data, null, 2));

    // Verileri formatla
    const formattedData = {
      success: data.success,
      timestamp: data.timestamp,
      base: data.base,
      rates: {
        gold: data.rates?.USDXAU || null,
        silver: data.rates?.USDXAG || null,
      },
    };

    return NextResponse.json(formattedData);
  } catch (error) {
    console.error('Metal prices API error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch metal prices' },
      { status: 500 }
    );
  }
}

