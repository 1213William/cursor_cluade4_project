document.addEventListener('DOMContentLoaded', function() {
    const sidebar = document.getElementById('sidebar');
    const toggleBtn = document.getElementById('toggleBtn');
    const mainContent = document.getElementById('mainContent');
    
    // 初始化工具提示数据
    const menuItems = document.querySelectorAll('.menu-item');
    const tooltipTexts = ['首页概览', '日志', '模块', '设置', 'API', '知识库'];
    
    menuItems.forEach((item, index) => {
        item.setAttribute('data-tooltip', tooltipTexts[index]);
    });
    
    // 切换侧边栏收起/展开状态
    function toggleSidebar() {
        sidebar.classList.toggle('collapsed');
        
        // 保存状态到本地存储
        const isCollapsed = sidebar.classList.contains('collapsed');
        localStorage.setItem('sidebarCollapsed', isCollapsed);
        
        // 更新切换按钮图标
        const icon = toggleBtn.querySelector('i');
        if (isCollapsed) {
            icon.className = 'fas fa-chevron-right';
        } else {
            icon.className = 'fas fa-bars';
        }
    }
    
    // 绑定切换按钮事件
    toggleBtn.addEventListener('click', toggleSidebar);
    
    // 从本地存储恢复侧边栏状态
    const savedState = localStorage.getItem('sidebarCollapsed');
    if (savedState === 'true') {
        sidebar.classList.add('collapsed');
        const icon = toggleBtn.querySelector('i');
        icon.className = 'fas fa-chevron-right';
    }
    
    // 移动端处理
    function handleMobileView() {
        if (window.innerWidth <= 768) {
            sidebar.classList.remove('collapsed');
            sidebar.classList.add('mobile-hidden');
        } else {
            sidebar.classList.remove('mobile-hidden');
            // 恢复桌面端的收起状态
            const savedState = localStorage.getItem('sidebarCollapsed');
            if (savedState === 'true') {
                sidebar.classList.add('collapsed');
            }
        }
    }
    
    // 监听窗口大小变化
    window.addEventListener('resize', handleMobileView);
    handleMobileView();
    
    // 移动端点击外部区域收起侧边栏
    document.addEventListener('click', function(event) {
        if (window.innerWidth <= 768) {
            const isClickInsideSidebar = sidebar.contains(event.target);
            const isClickOnToggleBtn = toggleBtn.contains(event.target);
            
            if (!isClickInsideSidebar && !isClickOnToggleBtn && sidebar.classList.contains('mobile-open')) {
                sidebar.classList.remove('mobile-open');
            }
        }
    });
    
    // 移动端切换按钮功能
    if (window.innerWidth <= 768) {
        toggleBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            sidebar.classList.toggle('mobile-open');
        });
    }
    
    // 菜单项点击效果
    const menuLinks = document.querySelectorAll('.menu-link');
    menuLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // 移除其他菜单项的激活状态
            menuLinks.forEach(l => l.classList.remove('active'));
            
            // 添加当前菜单项的激活状态
            this.classList.add('active');
            
            // 在移动端点击菜单项后收起侧边栏
            if (window.innerWidth <= 768) {
                sidebar.classList.remove('mobile-open');
            }
        });
    });
    
    // 搜索功能
    const searchBtn = document.querySelector('.search-btn');
    const searchInput = document.querySelector('.search-input');
    
    searchBtn.addEventListener('click', function() {
        const searchTerm = searchInput.value.trim();
        if (searchTerm) {
            console.log('搜索:', searchTerm);
            // 这里可以添加实际的搜索逻辑
        }
    });
    
    // 回车键搜索
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            searchBtn.click();
        }
    });
    
    // 新增按钮功能
    const addBtn = document.querySelector('.add-btn');
    addBtn.addEventListener('click', function() {
        console.log('新增条目');
        // 这里可以添加新增条目的逻辑
    });
    
    // 表格操作按钮功能
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('edit-btn')) {
            const row = e.target.closest('tr');
            const name = row.cells[0].textContent;
            console.log('编辑:', name);
            // 这里可以添加编辑逻辑
        }
        
        if (e.target.classList.contains('delete-btn')) {
            const row = e.target.closest('tr');
            const name = row.cells[0].textContent;
            if (confirm(`确定要删除 "${name}" 吗？`)) {
                console.log('删除:', name);
                // 这里可以添加删除逻辑
                row.remove();
            }
        }
    });
    
    // 添加菜单项激活样式
    const style = document.createElement('style');
    style.textContent = `
        .menu-link.active {
            background-color: rgba(255, 255, 255, 0.2) !important;
            border-right: 3px solid #3498db;
        }
        
        .sidebar.collapsed .menu-link.active {
            border-right: none;
            border-left: 3px solid #3498db;
        }
    `;
    document.head.appendChild(style);
    
    // 默认激活第一个菜单项
    if (menuLinks.length > 0) {
        menuLinks[0].classList.add('active');
    }
});