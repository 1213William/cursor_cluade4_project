// 授权管理API模拟服务
// 这是一个Node.js后端API模拟，可以用Express.js运行

const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

// 中间件
app.use(cors());
app.use(express.json());
app.use(express.static('../')); // 提供静态文件服务

// 模拟数据存储
let authDatabase = [
    {
        id: 1,
        name: '京东',
        knowledge: '知识库LOGO + 名称',
        status: '已连接',
        creator: '高飞',
        createTime: '2025.08.19 15:15:15',
        modifier: '高飞',
        modifyTime: '2025.08.19 15:15:15',
        description: '京东平台API授权连接',
        apiKey: 'jd_api_key_***',
        secretKey: 'jd_secret_***',
        permissions: ['read', 'write'],
        lastConnectTime: '2025.08.19 15:10:00',
        connectionCount: 156
    },
    {
        id: 2,
        name: '万里牛',
        knowledge: '知识库LOGO + 名称',
        status: '未连接',
        creator: '高飞',
        createTime: '2025.08.19 15:15:15',
        modifier: '高飞',
        modifyTime: '2025.08.19 15:15:15',
        description: '万里牛ERP系统授权连接',
        apiKey: 'wln_api_key_***',
        secretKey: 'wln_secret_***',
        permissions: ['read'],
        lastConnectTime: null,
        connectionCount: 0
    }
];

let nextId = 3;

// 工具函数
const getCurrentTime = () => {
    return new Date().toLocaleString('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    }).replace(/\//g, '.').replace(/,/g, '');
};

const validateAuthData = (data) => {
    const errors = [];
    
    if (!data.name || data.name.trim().length < 2) {
        errors.push('授权名称至少需要2个字符');
    }
    
    if (!data.knowledge) {
        errors.push('请选择关联知识库');
    }
    
    if (data.name && authDatabase.some(auth => auth.name === data.name && auth.id !== data.id)) {
        errors.push('授权名称已存在');
    }
    
    return errors;
};

// API路由

// 获取授权列表
app.get('/api/authorizations', (req, res) => {
    try {
        const { name, status, knowledge, page = 1, limit = 10 } = req.query;
        
        let filteredData = [...authDatabase];
        
        // 过滤条件
        if (name) {
            filteredData = filteredData.filter(auth => 
                auth.name.toLowerCase().includes(name.toLowerCase())
            );
        }
        
        if (status) {
            filteredData = filteredData.filter(auth => auth.status === status);
        }
        
        if (knowledge) {
            filteredData = filteredData.filter(auth => auth.knowledge === knowledge);
        }
        
        // 分页
        const startIndex = (page - 1) * limit;
        const endIndex = startIndex + parseInt(limit);
        const paginatedData = filteredData.slice(startIndex, endIndex);
        
        res.json({
            success: true,
            data: paginatedData,
            pagination: {
                current: parseInt(page),
                total: Math.ceil(filteredData.length / limit),
                count: filteredData.length,
                limit: parseInt(limit)
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: '获取授权列表失败',
            error: error.message
        });
    }
});

// 获取单个授权详情
app.get('/api/authorizations/:id', (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const auth = authDatabase.find(item => item.id === id);
        
        if (!auth) {
            return res.status(404).json({
                success: false,
                message: '授权项不存在'
            });
        }
        
        res.json({
            success: true,
            data: auth
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: '获取授权详情失败',
            error: error.message
        });
    }
});

// 创建新授权
app.post('/api/authorizations', (req, res) => {
    try {
        const authData = req.body;
        const errors = validateAuthData(authData);
        
        if (errors.length > 0) {
            return res.status(400).json({
                success: false,
                message: '数据验证失败',
                errors
            });
        }
        
        const newAuth = {
            id: nextId++,
            name: authData.name.trim(),
            knowledge: authData.knowledge,
            status: authData.status || '未连接',
            description: authData.description || '',
            creator: authData.creator || '系统用户',
            createTime: getCurrentTime(),
            modifier: authData.creator || '系统用户',
            modifyTime: getCurrentTime(),
            apiKey: `api_key_${Date.now()}`,
            secretKey: `secret_${Date.now()}`,
            permissions: authData.permissions || ['read'],
            lastConnectTime: null,
            connectionCount: 0
        };
        
        authDatabase.push(newAuth);
        
        res.status(201).json({
            success: true,
            message: '授权创建成功',
            data: newAuth
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: '创建授权失败',
            error: error.message
        });
    }
});

// 更新授权
app.put('/api/authorizations/:id', (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const authData = req.body;
        const index = authDatabase.findIndex(item => item.id === id);
        
        if (index === -1) {
            return res.status(404).json({
                success: false,
                message: '授权项不存在'
            });
        }
        
        // 验证数据（排除当前项）
        authData.id = id;
        const errors = validateAuthData(authData);
        
        if (errors.length > 0) {
            return res.status(400).json({
                success: false,
                message: '数据验证失败',
                errors
            });
        }
        
        // 更新数据
        authDatabase[index] = {
            ...authDatabase[index],
            name: authData.name.trim(),
            knowledge: authData.knowledge,
            status: authData.status,
            description: authData.description || '',
            modifier: authData.modifier || '系统用户',
            modifyTime: getCurrentTime()
        };
        
        res.json({
            success: true,
            message: '授权更新成功',
            data: authDatabase[index]
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: '更新授权失败',
            error: error.message
        });
    }
});

// 删除授权
app.delete('/api/authorizations/:id', (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const index = authDatabase.findIndex(item => item.id === id);
        
        if (index === -1) {
            return res.status(404).json({
                success: false,
                message: '授权项不存在'
            });
        }
        
        const deletedAuth = authDatabase.splice(index, 1)[0];
        
        res.json({
            success: true,
            message: '授权删除成功',
            data: deletedAuth
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: '删除授权失败',
            error: error.message
        });
    }
});

// 批量删除授权
app.delete('/api/authorizations/batch', (req, res) => {
    try {
        const { ids } = req.body;
        
        if (!Array.isArray(ids) || ids.length === 0) {
            return res.status(400).json({
                success: false,
                message: '请提供要删除的授权ID列表'
            });
        }
        
        const deletedAuths = [];
        ids.forEach(id => {
            const index = authDatabase.findIndex(item => item.id === parseInt(id));
            if (index !== -1) {
                deletedAuths.push(authDatabase.splice(index, 1)[0]);
            }
        });
        
        res.json({
            success: true,
            message: `成功删除 ${deletedAuths.length} 个授权项`,
            data: deletedAuths
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: '批量删除失败',
            error: error.message
        });
    }
});

// 测试连接
app.post('/api/authorizations/:id/test', (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const auth = authDatabase.find(item => item.id === id);
        
        if (!auth) {
            return res.status(404).json({
                success: false,
                message: '授权项不存在'
            });
        }
        
        // 模拟连接测试（70%成功率）
        const isSuccess = Math.random() > 0.3;
        
        if (isSuccess) {
            // 更新连接状态
            auth.status = '已连接';
            auth.lastConnectTime = getCurrentTime();
            auth.connectionCount++;
            
            res.json({
                success: true,
                message: '连接测试成功',
                data: {
                    status: '已连接',
                    lastConnectTime: auth.lastConnectTime,
                    responseTime: Math.floor(Math.random() * 200) + 50 // 50-250ms
                }
            });
        } else {
            auth.status = '未连接';
            
            res.json({
                success: false,
                message: '连接测试失败',
                error: '无法连接到目标服务，请检查配置'
            });
        }
    } catch (error) {
        res.status(500).json({
            success: false,
            message: '测试连接失败',
            error: error.message
        });
    }
});

// 获取统计信息
app.get('/api/authorizations/stats', (req, res) => {
    try {
        const total = authDatabase.length;
        const connected = authDatabase.filter(auth => auth.status === '已连接').length;
        const disconnected = total - connected;
        const totalConnections = authDatabase.reduce((sum, auth) => sum + auth.connectionCount, 0);
        
        res.json({
            success: true,
            data: {
                total,
                connected,
                disconnected,
                connectionRate: total > 0 ? Math.round((connected / total) * 100) : 0,
                totalConnections,
                averageConnections: total > 0 ? Math.round(totalConnections / total) : 0
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: '获取统计信息失败',
            error: error.message
        });
    }
});

// 获取知识库列表
app.get('/api/knowledge-bases', (req, res) => {
    try {
        const knowledgeBases = [
            { id: 1, name: '知识库LOGO + 名称', type: '综合知识库', status: '活跃' },
            { id: 2, name: '技术文档库', type: '技术文档', status: '活跃' },
            { id: 3, name: '产品规范库', type: '产品文档', status: '活跃' },
            { id: 4, name: '用户手册库', type: '用户指南', status: '维护中' }
        ];
        
        res.json({
            success: true,
            data: knowledgeBases
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: '获取知识库列表失败',
            error: error.message
        });
    }
});

// 错误处理中间件
app.use((err, req, res, next) => {
    console.error('API错误:', err);
    res.status(500).json({
        success: false,
        message: '服务器内部错误',
        error: process.env.NODE_ENV === 'development' ? err.message : '请联系管理员'
    });
});

// 404处理
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'API接口不存在'
    });
});

// 启动服务器
if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`授权管理API服务器运行在 http://localhost:${PORT}`);
        console.log('API文档:');
        console.log('  GET    /api/authorizations     - 获取授权列表');
        console.log('  GET    /api/authorizations/:id - 获取授权详情');
        console.log('  POST   /api/authorizations     - 创建授权');
        console.log('  PUT    /api/authorizations/:id - 更新授权');
        console.log('  DELETE /api/authorizations/:id - 删除授权');
        console.log('  POST   /api/authorizations/:id/test - 测试连接');
        console.log('  GET    /api/authorizations/stats - 获取统计信息');
        console.log('  GET    /api/knowledge-bases     - 获取知识库列表');
    });
}

module.exports = app;