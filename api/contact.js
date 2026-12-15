export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Метод не поддерживается' });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    return res.status(500).json({
      ok: false,
      error: 'Не настроены переменные окружения Telegram на сервере',
    });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const name = String(body.name || '').trim();
    const contact = String(body.contact || '').trim();
    const service = String(body.service || 'Сайт').trim();
    const exampleProject = String(body.exampleProject || '').trim();
    const message = String(body.message || '').trim();

    if (!name || !contact || !message) {
      return res.status(400).json({
        ok: false,
        error: 'Заполните имя, контакт и описание задачи',
      });
    }

    const lines = [
      'Новая заявка с сайта-портфолио',
      '',
      `Имя: ${name}`,
      `Контакт: ${contact}`,
      `Направление: ${service}`,
    ];

    if (exampleProject) {
      lines.push(`Пример из портфолио: ${exampleProject}`);
    }

    lines.push('', 'Задача:', message);

    const tgResponse = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: lines.join('\n'),
      }),
    });

    const tgData = await tgResponse.json();

    if (!tgResponse.ok || !tgData.ok) {
      return res.status(502).json({
        ok: false,
        error: 'Telegram не принял сообщение',
      });
    }

    return res.status(200).json({ ok: true });
  } catch {
    return res.status(500).json({
      ok: false,
      error: 'Ошибка при обработке заявки',
    });
  }
}