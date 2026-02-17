// Vercel Serverless Function - AI API代理（支持多提供商）
export default async function handler(req, res) {
    // 只允许POST请求
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const { prompt, config } = req.body;

    if (!prompt) {
        return res.status(400).json({ error: 'Missing prompt parameter' });
    }

    // 确定使用哪个API配置
    const providerConfig = config && config.apiKey ? config : {
        provider: 'anthropic',
        apiKey: process.env.ANTHROPIC_API_KEY,
        model: 'claude-3-5-sonnet-20241022',
        baseUrl: '',
        temperature: 0.8,
        maxTokens: 2000
    };

    // 如果没有API密钥，返回错误
    if (!providerConfig.apiKey) {
        return res.status(500).json({
            error: 'API key required',
            message: '请在前端配置API密钥或设置服务器环境变量'
        });
    }

    // 根据提供商构造请求
    let apiUrl, headers, body;

    if (providerConfig.provider === 'anthropic') {
        apiUrl = providerConfig.baseUrl || 'https://api.anthropic.com/v1/messages';
        headers = {
            'Content-Type': 'application/json',
            'x-api-key': providerConfig.apiKey,
            'anthropic-version': '2023-06-01'
        };
        body = {
            model: providerConfig.model,
            max_tokens: providerConfig.maxTokens,
            temperature: providerConfig.temperature,
            messages: [{ role: 'user', content: prompt }]
        };
    } else if (providerConfig.provider === 'openai') {
        apiUrl = providerConfig.baseUrl || 'https://api.openai.com/v1/chat/completions';
        headers = {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${providerConfig.apiKey}`
        };
        body = {
            model: providerConfig.model,
            max_tokens: providerConfig.maxTokens,
            temperature: providerConfig.temperature,
            messages: [{ role: 'user', content: prompt }]
        };
    } else if (providerConfig.provider === 'openrouter') {
        apiUrl = providerConfig.baseUrl || 'https://openrouter.ai/api/v1/chat/completions';
        headers = {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${providerConfig.apiKey}`,
            'HTTP-Referer': process.env.NEXT_PUBLIC_APP_URL || 'https://your-app.vercel.app',
            'X-Title': '抖音内容助手'
        };
        body = {
            model: providerConfig.model,
            max_tokens: providerConfig.maxTokens,
            temperature: providerConfig.temperature,
            messages: [{ role: 'user', content: prompt }]
        };
    } else if (providerConfig.provider === 'baidu') {
        apiUrl = providerConfig.baseUrl || 'https://aip.baidubce.com/rpc/2.0/ai_custom/v1/wenxinworkshop/chat';
        headers = {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${providerConfig.apiKey}`
        };
        body = {
            message: {
                role: 'user',
                content: prompt
            },
            parameters: {
                temperature: providerConfig.temperature,
                max_output_tokens: providerConfig.maxTokens
            }
        };
    } else if (providerConfig.provider === 'ali') {
        apiUrl = providerConfig.baseUrl || 'https://dashscope.aliyuncs.com/api/v1/services/aigc/text-generation/generation';
        headers = {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${providerConfig.apiKey}`
        };
        body = {
            model: providerConfig.model,
            input: {
                messages: [{ role: 'user', content: prompt }]
            },
            parameters: {
                temperature: providerConfig.temperature,
                max_length: providerConfig.maxTokens
            }
        };
    } else {
        return res.status(400).json({
            error: 'Unsupported provider',
            message: `不支持的提供商: ${providerConfig.provider}`
        });
    }

    try {
        console.log(`[API] 调用 ${providerConfig.provider} (${providerConfig.model}), prompt长度:`, prompt.length);

        const response = await fetch(apiUrl, {
            method: 'POST',
            headers,
            body: JSON.stringify(body)
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error(`[API] ${providerConfig.provider}返回错误:`, response.status, errorText);
            return res.status(response.status).json({
                error: `${providerConfig.provider} API request failed`,
                details: errorText
            });
        }

        const data = await response.json();

        // 提取回复内容
        let content = '';
        if (providerConfig.provider === 'anthropic' || providerConfig.provider === 'openai' || providerConfig.provider === 'openrouter') {
            content = data.content?.[0]?.text || data.choices?.[0]?.message?.content || '';
        } else if (providerConfig.provider === 'baidu') {
            content = data.result || data.error_msg || '';
        } else if (providerConfig.provider === 'ali') {
            content = data.output?.choices?.[0]?.message?.content || '';
        }

        console.log(`[API] 调用成功，返回内容长度:`, content.length);

        res.json({
            success: true,
            content: content,
            usage: data.usage,
            provider: providerConfig.provider,
            model: providerConfig.model
        });

    } catch (error) {
        console.error('API proxy error:', error);
        res.status(500).json({
            error: 'Internal server error',
            message: error.message
        });
    }
}
