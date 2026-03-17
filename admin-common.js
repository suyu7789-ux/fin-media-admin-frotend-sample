function loadAdminLayout() {
    fetch('admin-header.html')
        .then(response => response.text())
        .then(data => {
            const container = document.getElementById('admin-layout-container');
            if (container) {
                container.innerHTML = data;
                // 自动高亮菜单
                const currentPage = window.location.pathname.split("/").pop();
                const navItems = document.querySelectorAll('.admin-nav-item');
                navItems.forEach(item => {
                    if (item.getAttribute('data-page') === currentPage) {
                        item.style.background = 'rgba(255,255,255,0.1)';
                        item.style.opacity = '1';
                        item.style.borderLeft = '4px solid #3b82f6';
                    }
                });
            }
        });
}
document.addEventListener('DOMContentLoaded', loadAdminLayout);