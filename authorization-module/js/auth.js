// 授权管理系统 JavaScript

class AuthorizationManager {
    constructor() {
        this.authData = [
            {
                id: 1,
                name: '京东',
                knowledge: '知识库LOGO + 名称',
                status: '已连接',
                creator: '高飞',
                createTime: '2025.08.19 15:15:15',
                modifier: '高飞',
                modifyTime: '2025.08.19 15:15:15',
                description: '京东平台API授权连接'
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
                description: '万里牛ERP系统授权连接'
            }
        ];
        this.currentEditId = null;
        this.currentDeleteId = null;
        this.init();
    }

    init() {
        this.bindEvents();
        this.renderTable();
        this.setupFormValidation();
    }

    bindEvents() {
        // 搜索功能
        document.getElementById('search-name').addEventListener('input', () => this.filterData());
        document.getElementById('search-status').addEventListener('change', () => this.filterData());
        document.getElementById('search-knowledge').addEventListener('change', () => this.filterData());

        // 模态框事件
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                this.closeModal();
            }
        });

        // ESC键关闭模态框
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeModal();
                this.closeDeleteModal();
            }
        });

        // 表单提交
        document.getElementById('authForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveAuth();
        });
    }

    renderTable(data = this.authData) {
        const tbody = document.getElementById('auth-table-body');
        
        if (data.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="6" class="empty-state">
                        <i class="fas fa-inbox"></i>
                        <h3>暂无数据</h3>
                        <p>点击"新增授权"按钮添加第一个授权项</p>
                    </td>
                </tr>
            `;
            return;
        }

        tbody.innerHTML = data.map(item => `
            <tr class="fade-in">
                <td>${this.escapeHtml(item.name)}</td>
                <td>${this.escapeHtml(item.knowledge)}</td>
                <td>
                    <span class="status-${item.status === '已连接' ? 'connected' : 'disconnected'}">
                        ${this.escapeHtml(item.status)}
                    </span>
                </td>
                <td>${this.escapeHtml(item.creator)}/${this.escapeHtml(item.createTime)}</td>
                <td>${this.escapeHtml(item.modifier)}/${this.escapeHtml(item.modifyTime)}</td>
                <td>
                    <button class="btn-action btn-edit" onclick="authManager.editAuth(${item.id})" title="编辑授权">
                        <i class="fas fa-edit"></i> 编辑
                    </button>
                    <button class="btn-action btn-delete" onclick="authManager.deleteAuth(${item.id})" title="删除授权">
                        <i class="fas fa-trash"></i> 删除
                    </button>
                </td>
            </tr>
        `).join('');
    }

    filterData() {
        const nameFilter = document.getElementById('search-name').value.toLowerCase();
        const statusFilter = document.getElementById('search-status').value;
        const knowledgeFilter = document.getElementById('search-knowledge').value;

        const filteredData = this.authData.filter(item => {
            const nameMatch = !nameFilter || item.name.toLowerCase().includes(nameFilter);
            const statusMatch = !statusFilter || item.status === statusFilter;
            const knowledgeMatch = !knowledgeFilter || item.knowledge === knowledgeFilter;
            
            return nameMatch && statusMatch && knowledgeMatch;
        });

        this.renderTable(filteredData);
        this.highlightSearchResults(nameFilter);
    }

    highlightSearchResults(searchTerm) {
        if (!searchTerm) return;

        const cells = document.querySelectorAll('#auth-table-body td:first-child');
        cells.forEach(cell => {
            const text = cell.textContent;
            if (text.toLowerCase().includes(searchTerm)) {
                const regex = new RegExp(`(${searchTerm})`, 'gi');
                cell.innerHTML = text.replace(regex, '<span class="highlight">$1</span>');
            }
        });
    }

    openAddModal() {
        document.getElementById('modal-title').textContent = '新增授权';
        document.getElementById('authForm').reset();
        this.currentEditId = null;
        document.getElementById('authModal').style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        // 聚焦到第一个输入框
        setTimeout(() => {
            document.getElementById('auth-name').focus();
        }, 300);
    }

    editAuth(id) {
        const auth = this.authData.find(item => item.id === id);
        if (!auth) {
            this.showNotification('授权项不存在', 'error');
            return;
        }

        document.getElementById('modal-title').textContent = '编辑授权';
        document.getElementById('auth-name').value = auth.name;
        document.getElementById('auth-knowledge').value = auth.knowledge;
        document.getElementById('auth-status').value = auth.status;
        document.getElementById('auth-description').value = auth.description || '';
        
        this.currentEditId = id;
        document.getElementById('authModal').style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    deleteAuth(id) {
        this.currentDeleteId = id;
        document.getElementById('deleteModal').style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    confirmDelete() {
        if (this.currentDeleteId) {
            const index = this.authData.findIndex(item => item.id === this.currentDeleteId);
            if (index !== -1) {
                this.authData.splice(index, 1);
                this.renderTable();
                this.showNotification('授权项删除成功', 'success');
                this.saveToLocalStorage();
            }
        }
        this.closeDeleteModal();
    }

    closeModal() {
        document.getElementById('authModal').style.display = 'none';
        document.body.style.overflow = 'auto';
        this.currentEditId = null;
        this.clearFormErrors();
    }

    closeDeleteModal() {
        document.getElementById('deleteModal').style.display = 'none';
        document.body.style.overflow = 'auto';
        this.currentDeleteId = null;
    }

    saveAuth() {
        const form = document.getElementById('authForm');
        const formData = new FormData(form);
        
        const authData = {
            name: formData.get('name').trim(),
            knowledge: formData.get('knowledge'),
            status: formData.get('status') || '未连接',
            description: formData.get('description').trim()
        };

        // 表单验证
        if (!this.validateForm(authData)) {
            return;
        }

        const currentTime = new Date().toLocaleString('zh-CN', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        }).replace(/\//g, '.').replace(/,/g, '');

        if (this.currentEditId) {
            // 编辑现有授权
            const index = this.authData.findIndex(item => item.id === this.currentEditId);
            if (index !== -1) {
                this.authData[index] = {
                    ...this.authData[index],
                    ...authData,
                    modifier: '高飞', // 实际项目中应该从用户会话获取
                    modifyTime: currentTime
                };
                this.showNotification('授权更新成功', 'success');
            }
        } else {
            // 新增授权
            const newAuth = {
                id: Math.max(...this.authData.map(item => item.id), 0) + 1,
                ...authData,
                creator: '高飞', // 实际项目中应该从用户会话获取
                createTime: currentTime,
                modifier: '高飞',
                modifyTime: currentTime
            };
            this.authData.push(newAuth);
            this.showNotification('授权添加成功', 'success');
        }

        this.renderTable();
        this.closeModal();
        this.saveToLocalStorage();
    }

    validateForm(data) {
        this.clearFormErrors();
        let isValid = true;

        // 验证授权名称
        if (!data.name) {
            this.showFieldError('auth-name', '请输入授权名称');
            isValid = false;
        } else if (data.name.length < 2) {
            this.showFieldError('auth-name', '授权名称至少需要2个字符');
            isValid = false;
        } else {
            // 检查名称是否重复（编辑时排除自己）
            const duplicate = this.authData.find(item => 
                item.name === data.name && item.id !== this.currentEditId
            );
            if (duplicate) {
                this.showFieldError('auth-name', '授权名称已存在');
                isValid = false;
            }
        }

        // 验证知识库
        if (!data.knowledge) {
            this.showFieldError('auth-knowledge', '请选择关联知识库');
            isValid = false;
        }

        return isValid;
    }

    showFieldError(fieldId, message) {
        const field = document.getElementById(fieldId);
        const formGroup = field.closest('.form-group');
        
        // 移除已存在的错误
        const existingError = formGroup.querySelector('.field-error');
        if (existingError) {
            existingError.remove();
        }

        // 添加错误样式
        field.style.borderColor = '#e74c3c';
        
        // 添加错误信息
        const errorDiv = document.createElement('div');
        errorDiv.className = 'field-error';
        errorDiv.style.cssText = 'color: #e74c3c; font-size: 12px; margin-top: 4px;';
        errorDiv.textContent = message;
        formGroup.appendChild(errorDiv);
    }

    clearFormErrors() {
        // 清除所有错误样式和信息
        document.querySelectorAll('.field-error').forEach(error => error.remove());
        document.querySelectorAll('#authForm input, #authForm select, #authForm textarea').forEach(field => {
            field.style.borderColor = '#dee2e6';
        });
    }

    setupFormValidation() {
        // 实时验证
        document.getElementById('auth-name').addEventListener('blur', () => {
            const value = document.getElementById('auth-name').value.trim();
            if (value && value.length < 2) {
                this.showFieldError('auth-name', '授权名称至少需要2个字符');
            }
        });

        document.getElementById('auth-name').addEventListener('input', () => {
            const field = document.getElementById('auth-name');
            if (field.style.borderColor === 'rgb(231, 76, 60)') {
                this.clearFormErrors();
            }
        });
    }

    refreshData() {
        // 模拟刷新数据
        this.showNotification('数据刷新中...', 'info');
        
        setTimeout(() => {
            this.renderTable();
            this.showNotification('数据刷新完成', 'success');
        }, 1000);
    }

    showNotification(message, type = 'success') {
        // 移除已存在的通知
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }

        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <i class="fas fa-${this.getNotificationIcon(type)}"></i>
            <span>${message}</span>
        `;
        
        document.body.appendChild(notification);

        // 3秒后自动移除
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.animation = 'slideOutRight 0.3s ease';
                setTimeout(() => {
                    notification.remove();
                }, 300);
            }
        }, 3000);
    }

    getNotificationIcon(type) {
        const icons = {
            success: 'check-circle',
            error: 'exclamation-circle',
            info: 'info-circle',
            warning: 'exclamation-triangle'
        };
        return icons[type] || 'info-circle';
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // 数据持久化
    saveToLocalStorage() {
        try {
            localStorage.setItem('authData', JSON.stringify(this.authData));
        } catch (error) {
            console.error('保存数据失败:', error);
        }
    }

    loadFromLocalStorage() {
        try {
            const saved = localStorage.getItem('authData');
            if (saved) {
                this.authData = JSON.parse(saved);
            }
        } catch (error) {
            console.error('加载数据失败:', error);
        }
    }

    // 导出数据
    exportData() {
        const dataStr = JSON.stringify(this.authData, null, 2);
        const dataBlob = new Blob([dataStr], {type: 'application/json'});
        const url = URL.createObjectURL(dataBlob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = `授权数据_${new Date().toISOString().split('T')[0]}.json`;
        link.click();
        
        URL.revokeObjectURL(url);
        this.showNotification('数据导出成功', 'success');
    }

    // 导入数据
    importData(file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const importedData = JSON.parse(e.target.result);
                if (Array.isArray(importedData)) {
                    this.authData = importedData;
                    this.renderTable();
                    this.saveToLocalStorage();
                    this.showNotification('数据导入成功', 'success');
                } else {
                    this.showNotification('数据格式错误', 'error');
                }
            } catch (error) {
                this.showNotification('导入失败：文件格式错误', 'error');
            }
        };
        reader.readAsText(file);
    }

    // 批量操作
    selectAll() {
        const checkboxes = document.querySelectorAll('.row-checkbox');
        const selectAllCheckbox = document.querySelector('.select-all-checkbox');
        
        checkboxes.forEach(checkbox => {
            checkbox.checked = selectAllCheckbox.checked;
        });
        
        this.updateBatchActions();
    }

    updateBatchActions() {
        const selectedRows = document.querySelectorAll('.row-checkbox:checked');
        const batchActions = document.querySelector('.batch-actions');
        
        if (selectedRows.length > 0) {
            if (!batchActions) {
                this.createBatchActions();
            }
            document.querySelector('.batch-count').textContent = selectedRows.length;
        } else if (batchActions) {
            batchActions.remove();
        }
    }

    createBatchActions() {
        const actionSection = document.querySelector('.action-section');
        const batchDiv = document.createElement('div');
        batchDiv.className = 'batch-actions';
        batchDiv.innerHTML = `
            <span class="batch-info">已选择 <span class="batch-count">0</span> 项</span>
            <button class="btn-secondary" onclick="authManager.batchDelete()">
                <i class="fas fa-trash"></i> 批量删除
            </button>
            <button class="btn-secondary" onclick="authManager.batchExport()">
                <i class="fas fa-download"></i> 批量导出
            </button>
        `;
        actionSection.appendChild(batchDiv);
    }

    // 统计信息
    getStatistics() {
        const total = this.authData.length;
        const connected = this.authData.filter(item => item.status === '已连接').length;
        const disconnected = total - connected;
        
        return {
            total,
            connected,
            disconnected,
            connectionRate: total > 0 ? Math.round((connected / total) * 100) : 0
        };
    }

    // 搜索建议
    getSearchSuggestions(query) {
        const suggestions = [];
        this.authData.forEach(item => {
            if (item.name.toLowerCase().includes(query.toLowerCase())) {
                suggestions.push(item.name);
            }
        });
        return [...new Set(suggestions)];
    }
}

// 全局函数（用于HTML onclick事件）
function openAddModal() {
    authManager.openAddModal();
}

function editAuth(id) {
    authManager.editAuth(id);
}

function deleteAuth(id) {
    authManager.deleteAuth(id);
}

function saveAuth() {
    authManager.saveAuth();
}

function closeModal() {
    authManager.closeModal();
}

function closeDeleteModal() {
    authManager.closeDeleteModal();
}

function confirmDelete() {
    authManager.confirmDelete();
}

function refreshData() {
    authManager.refreshData();
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
    // 创建全局授权管理器实例
    window.authManager = new AuthorizationManager();
    
    // 加载保存的数据
    authManager.loadFromLocalStorage();
    
    // 显示统计信息
    const stats = authManager.getStatistics();
    console.log('授权统计:', stats);
    
    // 添加键盘快捷键
    document.addEventListener('keydown', (e) => {
        // Ctrl/Cmd + N 新增授权
        if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
            e.preventDefault();
            authManager.openAddModal();
        }
        
        // Ctrl/Cmd + R 刷新数据
        if ((e.ctrlKey || e.metaKey) && e.key === 'r') {
            e.preventDefault();
            authManager.refreshData();
        }
    });

    // 添加搜索建议功能
    const searchInput = document.getElementById('search-name');
    let suggestionTimeout;
    
    searchInput.addEventListener('input', (e) => {
        clearTimeout(suggestionTimeout);
        suggestionTimeout = setTimeout(() => {
            const suggestions = authManager.getSearchSuggestions(e.target.value);
            // 这里可以添加搜索建议下拉框的实现
        }, 300);
    });

    // 添加文件导入功能
    const importInput = document.createElement('input');
    importInput.type = 'file';
    importInput.accept = '.json';
    importInput.style.display = 'none';
    importInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            authManager.importData(file);
        }
    });
    document.body.appendChild(importInput);

    // 可以通过控制台调用的导入功能
    window.importAuthData = () => {
        importInput.click();
    };

    // 可以通过控制台调用的导出功能
    window.exportAuthData = () => {
        authManager.exportData();
    };
});

// 添加滑出右侧动画
const slideOutRightKeyframes = `
    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }
`;

// 动态添加CSS动画
const style = document.createElement('style');
style.textContent = slideOutRightKeyframes;
document.head.appendChild(style);

// API模拟（实际项目中应该连接真实后端）
class AuthAPI {
    static async getAuthorizations(filters = {}) {
        // 模拟API延迟
        await new Promise(resolve => setTimeout(resolve, 500));
        
        return {
            success: true,
            data: authManager.authData,
            total: authManager.authData.length
        };
    }

    static async createAuthorization(authData) {
        await new Promise(resolve => setTimeout(resolve, 800));
        
        return {
            success: true,
            message: '授权创建成功',
            data: { id: Date.now(), ...authData }
        };
    }

    static async updateAuthorization(id, authData) {
        await new Promise(resolve => setTimeout(resolve, 600));
        
        return {
            success: true,
            message: '授权更新成功',
            data: { id, ...authData }
        };
    }

    static async deleteAuthorization(id) {
        await new Promise(resolve => setTimeout(resolve, 400));
        
        return {
            success: true,
            message: '授权删除成功'
        };
    }

    static async testConnection(id) {
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        return {
            success: Math.random() > 0.3, // 70%成功率
            message: Math.random() > 0.3 ? '连接测试成功' : '连接测试失败'
        };
    }
}

// 导出供其他模块使用
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { AuthorizationManager, AuthAPI };
}