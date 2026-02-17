/**
 * API测试脚本
 * 用法: node test-api.js
 * 作用：验证Claude API是否能正常调用
 */

require('dotenv').config();

const API_KEY = process.env.ANTHROPIC_API_KEY;

async function testAPI() {
    console.log('╔═══════════════════════════════════════════╗');
    console.log('║     抖音内容助手 - API测试工具            ║');
    console.log('╚═══════════════════════════════════════════╝');
    console.log();

    if (!API_KEY) {
        console.error('❌ 错误：未找到 ANTHROPIC_API_KEY');
        console.log('请在 .env.local 文件中配置：');
        console.log('ANTHROPIC_API_KEY=sk-ant-...');
        process.exit(1);
    }

    console.log('✅ API密钥已配置');
    console.log('🔗 正在测试Claude API连接...');
    console.log();

    const testPrompt = `
你是抖音电商文案专家。

商品：无线蓝牙耳机

请生成3个爆款钩子（简短吸引人的开头句）。

输出格式：纯文本列表，每行一个。
`;

    try {
        const response = await fetch('https://api.anthropic.com/v1/messages', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-api-key': API_KEY,
                'anthropic-version': '2023-06-01'
            },
            body: JSON.stringify({
                model: 'claude-3-5-sonnet-20241022',
                max_tokens: 500,
                messages: [
                    { role: 'user', content: testPrompt }
                ]
            })
        });

        if (!response.ok) {
            const error = await response.text();
            throw new Error(`HTTP ${response.status}: ${error}`);
        }

        const data = await response.json();
        const content = data.content?.[0]?.text || '';

        console.log('✅ API调用成功！');
        console.log();
        console.log('─'.repeat(50));
        console.log('📝 生成结果预览：');
        console.log('─'.repeat(50));
        console.log(content.trim());
        console.log('─'.repeat(50));
        console.log();
        console.log('📊 使用统计：');
        console.log(`   输入tokens: ${data.usage?.input_tokens || 'N/A'}`);
        console.log(`   输出tokens: ${data.usage?.output_tokens || 'N/A'}`);
        console.log();
        console.log('🎉 一切正常！可以启动web应用了');
        console.log('   运行: npm start');
        console.log('   访问: http://localhost:3000');

    } catch (error) {
        console.error('❌ API测试失败：');
        console.error('   错误信息:', error.message);
        console.log();
        console.log('🔧 故障排除：');
        console.log('1. 检查API密钥是否正确');
        console.log('2. 确认Anthropic账号有足够余额');
        console.log('3. 检查网络连接（可能需要代理）');
        console.log('4. 访问 https://console.anthropic.com/ 查看API状态');
        process.exit(1);
    }
}

// Node.js < 18 需要全局fetch polyfill
if (typeof fetch !== 'function') {
    global.fetch = require('node-fetch');
}

testAPI();
