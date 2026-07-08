export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  if (!process.env.ANTHROPIC_API_KEY) {
    return res.status(500).json({ error: 'ANTHROPIC_API_KEY não configurada nas variáveis de ambiente do projeto.' });
  }

  try {
    const { messages, system } = req.body || {};
    if (!messages) {
      return res.status(400).json({ error: 'Campo "messages" é obrigatório.' });
    }

    const body = {
      model: 'claude-sonnet-4-6',
      max_tokens: 1000,
      messages
    };
    if (system) body.system = system;

    const upstream = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify(body)
    });

    const data = await upstream.json();
    res.status(upstream.status).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message || 'Erro desconhecido ao chamar a API da Anthropic.' });
  }
}
