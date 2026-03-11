import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { message } = await request.json();

    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!botToken || !chatId) {
      console.error('Telegram env vars missing: TELEGRAM_BOT_TOKEN veya TELEGRAM_CHAT_ID tanımlı değil');
      return NextResponse.json({ ok: false, error: 'Bot config eksik' }, { status: 500 });
    }

    const url = `https://api.telegram.org/bot${botToken}/sendMessage`;

    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
        parse_mode: 'HTML',
      }),
    });

    const data = await res.json();
    return NextResponse.json({ ok: data.ok });
  } catch (err) {
    console.error('Telegram error:', err);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
