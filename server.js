/**
 * 本地开发服务器
 * 功能：
 * 1. 提供静态文件服务（index.html）
 * 2. 代理Claude API请求（避免CORS和暴露API密钥）
 */

require('dotenv').config();

const express = require('express');
const cors = require('cors');
const path = require('path');

// Node.js 18+ 内置 fetch，无需额外依赖
if (typeof globalThis.fetch === 'undefined') {
    console.error('❌ 需要 Node.js 18+ 版本（当前版本可能太旧）');
    console.error('   升级命令: npm install -g n && n latest');
    process.exit(1);
}

const app = express();
const PORT = process.env.PORT || 3000;

// 中间件
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname))); // 提供当前目录的静态文件

// 健康检查
app.get('/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// AI API 代理（支持多提供商）
app.post('/api/generate', async (req, res) => {
    const { prompt, config } = req.body; // config包含provider, apiKey, model, baseUrl, temperature, maxTokens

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
            'HTTP-Referer': process.env.APP_URL || 'http://localhost:3000',
            'X-Title': '抖音内容助手'
        };
        body = {
            model: providerConfig.model,
            max_tokens: providerConfig.maxTokens,
            temperature: providerConfig.temperature,
            messages: [{ role: 'user', content: prompt }]
        };
    } else if (providerConfig.provider === 'baidu') {
        // 百度文心一言格式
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
        // 阿里通义千问格式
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

        // 提取回复内容（格式因提供商而异）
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
        console.error('[API] 代理错误:', error);
        res.status(500).json({
            error: 'Internal server error',
            message: error.message
        });
    }
});

// 启动服务器
app.listen(PORT, () => {
    console.log(`
╔════════════════════════════════════════════════════╗
║     🚀 抖音电商内容助手 - 开发服务器已启动          ║
╠════════════════════════════════════════════════════╣
║  📍 本地地址: http://localhost:${PORT}              ║
║  🌐 网络地址: http://0.0.0.0:${PORT}              ║
║                                                    ║
║  ⚠️  确保已配置 ANTHROPIC_API_KEY 环境变量           ║
║  📖 查看文档: https://docs.anthropic.com           ║
╚════════════════════════════════════════════════════╝
    `);
});
