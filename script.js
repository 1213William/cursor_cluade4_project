// 菜单配置 - 包含权限控制
const menuConfig = [
    {
        id: 'dashboard',
        name: '仪表盘',
        icon: 'fas fa-tachometer-alt',
        url: '#dashboard',
        roles: ['admin', 'editor', 'viewer'] // 所有角色都可以访问
    },
    {
        id: 'users',
        name: '用户管理',
        icon: 'fas fa-users',
        url: '#users',
        roles: ['admin'] // 仅管理员可以访问
    },
    {
        id: 'content',
        name: '内容管理',
        icon: 'fas fa-file-alt',
        url: '#content',
        roles: ['admin', 'editor'] // 管理员和编辑员可以访问
    },
    {
        id: 'analytics',
        name: '数据分析',
        icon: 'fas fa-chart-bar',
        url: '#analytics',
        roles: ['admin', 'editor'] // 管理员和编辑员可以访问
    },
    {
        id: 'reports',
        name: '报表中心',
        icon: 'fas fa-file-export',
        url: '#reports',
        roles: ['admin', 'editor', 'viewer'] // 所有角色都可以访问
    },
    {
        id: 'settings',
        name: '系统设置',
        icon: 'fas fa-cog',
        url: '#settings',
        roles: ['admin'] // 仅管理员可以访问
    },
    {
        id: 'profile',
        name: '个人中心',
        icon: 'fas fa-user-circle',
        url: '#profile',
        roles: ['admin', 'editor', 'viewer'] // 所有角色都可以访问
    },
    {
        id: 'notifications',
        name: '消息通知',
        icon: 'fas fa-bell',
        url: '#notifications',
        roles: ['admin', 'editor', 'viewer'] // 所有角色都可以访问
    },
    {
        id: 'help',
        name: '帮助中心',
        icon: 'fas fa-question-circle',
        url: '#help',
        roles: ['admin', 'editor', 'viewer'] // 所有角色都可以访问
    }
];

// 当前用户状态
let currentUser = {
    name: '管理员',
    role: 'admin'
};

// DOM 元素
const sidebar = document.getElementById('sidebar');
const navList = document.getElementById('navList');
const menuToggle = document.getElementById('menuToggle');
const currentUserElement = document.getElementById('currentUser');

// 初始化应用
document.addEventListener('DOMContentLoaded', function() {
    initializeMenu();
    setupEventListeners();
    updateUserInfo();
});

// 初始化菜单
function initializeMenu() {
    renderMenu();
    setActiveMenuItem('dashboard'); // 默认激活仪表盘
}

// 渲染菜单 - 根据用户权限过滤
function renderMenu() {
    // 清空现有菜单
    navList.innerHTML = '';
    
    // 根据用户角色过滤菜单项
    const authorizedMenuItems = menuConfig.filter(item => 
        item.roles.includes(currentUser.role)
    );
    
    // 生成菜单HTML
    authorizedMenuItems.forEach((item, index) => {
        const menuItem = createMenuItem(item, index);
        navList.appendChild(menuItem);
    });
    
    // 添加加载动画延迟
    setTimeout(() => {
        const menuItems = document.querySelectorAll('.nav-item');
        menuItems.forEach((item, index) => {
            setTimeout(() => {
                item.style.animationDelay = `${index * 0.1}s`;
            }, index * 50);
        });
    }, 100);
}

// 创建菜单项元素
function createMenuItem(item, index) {
    const li = document.createElement('li');
    li.className = 'nav-item';
    li.style.animationDelay = `${index * 0.1}s`;
    
    li.innerHTML = `
        <a href="${item.url}" class="nav-link" data-menu-id="${item.id}">
            <span class="icon">
                <i class="${item.icon}"></i>
            </span>
            <span class="text">${item.name}</span>
        </a>
    `;
    
    // 添加点击事件
    const link = li.querySelector('.nav-link');
    link.addEventListener('click', function(e) {
        e.preventDefault();
        setActiveMenuItem(item.id);
        handleMenuClick(item);
    });
    
    return li;
}

// 设置活跃菜单项
function setActiveMenuItem(menuId) {
    // 移除所有活跃状态
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    
    // 添加活跃状态到指定菜单
    const activeLink = document.querySelector(`[data-menu-id="${menuId}"]`);
    if (activeLink) {
        activeLink.classList.add('active');
    }
}

// 处理菜单点击
function handleMenuClick(menuItem) {
    console.log(`点击了菜单: ${menuItem.name}`);
    
    // 更新页面内容（这里可以根据实际需求实现路由逻辑）
    updatePageContent(menuItem);
}

// 更新页面内容
function updatePageContent(menuItem) {
    const contentArea = document.querySelector('.content-area');
    const title = contentArea.querySelector('h1');
    const description = contentArea.querySelector('p');
    
    title.textContent = menuItem.name;
    description.textContent = `当前显示 ${menuItem.name} 页面内容。用户角色: ${currentUser.role}，可以访问此页面。`;
    
    // 添加页面切换动画
    contentArea.style.opacity = '0.5';
    setTimeout(() => {
        contentArea.style.opacity = '1';
    }, 200);
}

// 设置事件监听器
function setupEventListeners() {
    // 菜单折叠/展开
    menuToggle.addEventListener('click', function() {
        sidebar.classList.toggle('collapsed');
        
        // 保存折叠状态到localStorage
        const isCollapsed = sidebar.classList.contains('collapsed');
        localStorage.setItem('sidebarCollapsed', isCollapsed);
    });
    
    // 恢复折叠状态
    const savedCollapsedState = localStorage.getItem('sidebarCollapsed');
    if (savedCollapsedState === 'true') {
        sidebar.classList.add('collapsed');
    }
    
    // 响应式处理
    window.addEventListener('resize', handleResize);
    handleResize(); // 初始化时调用一次
}

// 响应式处理
function handleResize() {
    const isMobile = window.innerWidth <= 768;
    
    if (isMobile) {
        sidebar.classList.add('collapsed');
    } else {
        const savedCollapsedState = localStorage.getItem('sidebarCollapsed');
        if (savedCollapsedState !== 'true') {
            sidebar.classList.remove('collapsed');
        }
    }
}

// 设置用户角色
function setUserRole(role) {
    const roleNames = {
        'admin': '管理员',
        'editor': '编辑员',
        'viewer': '查看员'
    };
    
    currentUser.role = role;
    currentUser.name = roleNames[role];
    
    // 更新用户信息显示
    updateUserInfo();
    
    // 重新渲染菜单
    renderMenu();
    
    // 显示权限变更提示
    showNotification(`已切换到 ${roleNames[role]} 权限`, 'success');
    
    console.log(`用户角色已切换为: ${role}`);
}

// 更新用户信息显示
function updateUserInfo() {
    if (currentUserElement) {
        currentUserElement.textContent = currentUser.name;
    }
}

// 退出登录
function logout() {
    if (confirm('确定要退出登录吗？')) {
        // 清除用户数据
        currentUser = { name: '游客', role: 'viewer' };
        
        // 重新渲染菜单
        renderMenu();
        updateUserInfo();
        
        // 显示退出提示
        showNotification('已退出登录', 'info');
        
        console.log('用户已退出登录');
    }
}

// 显示通知消息
function showNotification(message, type = 'info') {
    // 创建通知元素
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#27ae60' : type === 'error' ? '#e74c3c' : '#3498db'};
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        font-size: 14px;
        font-weight: 500;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    notification.textContent = message;
    
    // 添加到页面
    document.body.appendChild(notification);
    
    // 显示动画
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // 自动隐藏
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// 获取用户权限菜单
function getUserAuthorizedMenus(userRole) {
    return menuConfig.filter(item => item.roles.includes(userRole));
}

// 检查用户是否有权限访问某个菜单
function hasPermission(menuId, userRole) {
    const menuItem = menuConfig.find(item => item.id === menuId);
    return menuItem && menuItem.roles.includes(userRole);
}

// 键盘快捷键支持
document.addEventListener('keydown', function(e) {
    // Alt + M 切换菜单折叠状态
    if (e.altKey && e.key === 'm') {
        e.preventDefault();
        menuToggle.click();
    }
    
    // Alt + 数字键快速导航
    if (e.altKey && e.key >= '1' && e.key <= '9') {
        e.preventDefault();
        const index = parseInt(e.key) - 1;
        const authorizedMenus = getUserAuthorizedMenus(currentUser.role);
        if (authorizedMenus[index]) {
            setActiveMenuItem(authorizedMenus[index].id);
            handleMenuClick(authorizedMenus[index]);
        }
    }
});

// 导出主要函数供外部调用
window.MenuSystem = {
    setUserRole,
    getUserAuthorizedMenus,
    hasPermission,
    setActiveMenuItem,
    logout
};