(function() {
    'use strict';

    const PLANS = {
        seed: {
            id: 'seed',
            name: 'Seed',
            price: 150,
            priceFormatted: 'R150',
            features: 'Business profile, one active funding application, AI funding readiness assessment, investor matching and basic dashboard.'
        },
        sprout: {
            id: 'sprout',
            name: 'Sprout',
            price: 499,
            priceFormatted: 'R499',
            features: 'Everything in Seed plus unlimited funding applications, enhanced analytics, document storage and priority investor matching.'
        },
        harvest: {
            id: 'harvest',
            name: 'Harvest',
            price: 1299,
            priceFormatted: 'R1 299',
            features: 'Everything in Sprout plus premium investor visibility, financial reporting, business performance tracking and dedicated business support.'
        }
    };

    let state = {
        currentPlan: localStorage.getItem('imbewu_plan') || 'seed',
        subscriptionStatus: localStorage.getItem('imbewu_subscription_status') || 'active'
    };

    function getElement(sel) { return document.querySelector(sel); }
    function getElements(sel) { return document.querySelectorAll(sel); }

    function showToast(message, type) {
        type = type || 'info';
        const colors = {
            success: '#00C389',
            error: '#EF4444',
            warning: '#F4C542',
            info: '#00D9FF'
        };
        const icons = {
            success: 'fa-check-circle',
            error: 'fa-exclamation-circle',
            warning: 'fa-exclamation-triangle',
            info: 'fa-info-circle'
        };
        const toast = document.createElement('div');
        toast.className = 'toast toast-' + type;
        toast.innerHTML = '<i class="fas ' + (icons[type] || icons.info) + '"></i><span>' + message + '</span>';
        const cardBg = getComputedStyle(document.documentElement).getPropertyValue('--card-bg').trim() || '#FFFFFF';
        const textColor = getComputedStyle(document.documentElement).getPropertyValue('--text').trim() || '#1E293B';
        Object.assign(toast.style, {
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            padding: '12px 20px',
            background: cardBg,
            color: textColor,
            borderRadius: '12px',
            boxShadow: '0 20px 48px rgba(0,0,0,0.15)',
            zIndex: '9999',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            borderLeft: '4px solid ' + (colors[type] || colors.info),
            animation: 'slideInUp 0.3s ease',
            maxWidth: '400px',
            fontFamily: 'Inter, sans-serif'
        });
        document.body.appendChild(toast);
        setTimeout(function() {
            toast.style.animation = 'slideOutDown 0.3s ease';
            setTimeout(function() { toast.remove(); }, 300);
        }, 3000);
    }

    function updateBadge() {
        const items = getElements('.notification-item');
        let unread = 0;
        for (let i = 0; i < items.length; i++) {
            if (items[i].classList.contains('unread')) unread++;
        }
        const badge = getElement('.icon-btn[data-badge]');
        if (badge) {
            if (unread > 0) {
                badge.setAttribute('data-badge', unread);
                badge.style.display = 'inline-block';
            } else {
                badge.removeAttribute('data-badge');
            }
        }
    }

    function markAllRead(e) {
        if (e) e.preventDefault();
        const items = getElements('.notification-item');
        for (let i = 0; i < items.length; i++) {
            items[i].classList.remove('unread');
        }
        updateBadge();
        showToast('All notifications marked as read', 'success');
    }

    function toggleTheme() {
        const isDark = document.documentElement.hasAttribute('data-theme');
        if (isDark) {
            document.documentElement.removeAttribute('data-theme');
            localStorage.setItem('imbewu-theme', 'light');
            const icon = getElement('#darkModeBtn i');
            if (icon) icon.className = 'fas fa-moon';
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('imbewu-theme', 'dark');
            const icon = getElement('#darkModeBtn i');
            if (icon) icon.className = 'fas fa-sun';
        }
    }

    function handleSearch(e) {
        const query = e.target.value.trim();
        const container = e.target.closest('.search-container');
        let resultsBox = container.querySelector('.search-results');
        if (resultsBox) resultsBox.remove();

        if (query.length < 2) return;

        const items = ['Business Profile', 'Funding Applications', 'AI Advisor', 'Investors', 'Documents', 'Analytics', 'Messages', 'Settings'];
        const filtered = items.filter(item => item.toLowerCase().includes(query.toLowerCase()));

        if (filtered.length === 0) {
            const div = document.createElement('div');
            div.className = 'search-results';
            div.innerHTML = '<div style="padding: 0.5rem 1rem; opacity: 0.5; font-size: 0.9rem;">No results found</div>';
            container.style.position = 'relative';
            container.appendChild(div);
            return;
        }

        const resultsDiv = document.createElement('div');
        resultsDiv.className = 'search-results';
        filtered.forEach(item => {
            const el = document.createElement('div');
            el.className = 'search-result-item';
            el.textContent = item;
            el.style.cssText = 'padding: 0.5rem 1rem; cursor: pointer; font-size: 0.9rem; transition: background 0.15s;';
            el.addEventListener('mouseenter', function() { this.style.background = 'var(--bg-secondary)'; });
            el.addEventListener('mouseleave', function() { this.style.background = 'transparent'; });
            el.addEventListener('click', function() {
                const input = container.querySelector('input');
                if (input) input.value = this.textContent;
                resultsDiv.remove();
                showToast('Search: ' + this.textContent, 'info');
            });
            resultsDiv.appendChild(el);
        });
        container.style.position = 'relative';
        container.appendChild(resultsDiv);
    }

    function handleLogout() {
        if (confirm('Are you sure you want to logout?')) {
            showToast('Logging out...', 'info');
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 1000);
        }
    }

    function renderCurrentPlan() {
        const plan = PLANS[state.currentPlan];
        if (!plan) return;
        const nameEl = getElement('#currentPlanName');
        const priceEl = getElement('#currentPlanPrice');
        const featuresEl = getElement('#currentPlanFeatures');
        const badgeEl = getElement('#planBadge');
        const statusEl = getElement('#planStatus');
        if (nameEl) nameEl.textContent = plan.name;
        if (priceEl) priceEl.textContent = plan.priceFormatted;
        if (featuresEl) featuresEl.textContent = plan.features;
        if (badgeEl) badgeEl.textContent = plan.name;
        if (statusEl) {
            const statusMap = { active: '✅ Active', inactive: '⛔ Inactive', cancelled: '⏳ Cancelled' };
            statusEl.textContent = statusMap[state.subscriptionStatus] || statusMap.active;
            statusEl.style.background = state.subscriptionStatus === 'active' ? 'var(--secondary)' : 'var(--error)';
            statusEl.style.color = state.subscriptionStatus === 'active' ? 'var(--primary)' : 'white';
        }

        const cards = getElements('.plan-card');
        for (let i = 0; i < cards.length; i++) {
            const card = cards[i];
            const existing = card.querySelector('.current-badge');
            if (existing) existing.remove();
            card.classList.remove('current-plan');
            if (card.dataset.plan === state.currentPlan) {
                card.classList.add('current-plan');
                const badge = document.createElement('div');
                badge.className = 'current-badge';
                badge.textContent = '✓ Current Plan';
                Object.assign(badge.style, {
                    position: 'absolute',
                    top: '10px',
                    right: '10px',
                    background: '#00C389',
                    color: '#081C3A',
                    padding: '2px 12px',
                    borderRadius: '60px',
                    fontSize: '0.7rem',
                    fontWeight: '700',
                    zIndex: '10'
                });
                card.appendChild(badge);
            }
        }

        const btns = getElements('.plan-select-btn');
        for (let i = 0; i < btns.length; i++) {
            const btn = btns[i];
            const planId = btn.dataset.plan;
            if (planId === state.currentPlan) {
                btn.textContent = '✓ Current Plan';
                btn.className = 'btn btn-outline plan-select-btn';
                btn.disabled = true;
                btn.style.opacity = '0.5';
            } else {
                btn.textContent = 'Select Plan';
                btn.className = planId === 'harvest' ? 'btn btn-gold plan-select-btn' : 'btn btn-primary plan-select-btn';
                btn.disabled = false;
                btn.style.opacity = '1';
            }
        }
    }

    function changePlan(planId) {
        if (!PLANS[planId]) {
            showToast('Invalid plan selected', 'error');
            return;
        }
        if (planId === state.currentPlan) {
            showToast('You are already on this plan', 'info');
            return;
        }
        const plan = PLANS[planId];
        const currentName = PLANS[state.currentPlan].name;
        if (confirm('Are you sure you want to switch to the ' + plan.name + ' plan (' + plan.priceFormatted + '/month)?\n\nYour current plan (' + currentName + ') will be cancelled.')) {
            showToast('Processing plan change...', 'info');
            setTimeout(function() {
                state.currentPlan = planId;
                state.subscriptionStatus = 'active';
                localStorage.setItem('imbewu_plan', planId);
                localStorage.setItem('imbewu_subscription_status', 'active');
                renderCurrentPlan();
                showToast('✅ Successfully switched to ' + plan.name + ' plan!', 'success');
            }, 1500);
        }
    }

    function cancelSubscription() {
        if (state.subscriptionStatus === 'cancelled') {
            showToast('Your subscription is already cancelled', 'warning');
            return;
        }
        if (confirm('Are you sure you want to cancel your ' + PLANS[state.currentPlan].name + ' subscription?\n\nYou will lose access to premium features at the end of your billing cycle.')) {
            showToast('Processing cancellation...', 'info');
            setTimeout(function() {
                state.subscriptionStatus = 'cancelled';
                localStorage.setItem('imbewu_subscription_status', 'cancelled');
                renderCurrentPlan();
                showToast('📅 Subscription cancelled. You will have access until the end of your billing cycle.', 'warning');
            }, 1500);
        }
    }

    function toggleCommentSection(e) {
        const btn = e.currentTarget;
        const post = btn.closest('.post-card');
        if (!post) return;
        const section = post.querySelector('.comment-section');
        if (section) {
            const isHidden = section.style.display === 'none';
            section.style.display = isHidden ? 'block' : 'none';
        }
    }

    function handleConnect(e) {
        e.preventDefault();
        showToast('Connection request sent!', 'success');
    }

    function handleNewPostToggle(e) {
        const card = getElement('#newPostCard');
        if (card) {
            const isHidden = card.style.display === 'none' || !card.style.display;
            card.style.display = isHidden ? 'block' : 'none';
        }
    }

    function submitNewPost(e) {
        const textarea = getElement('#newPostCard textarea');
        if (textarea && textarea.value.trim()) {
            showToast('Post published!', 'success');
            textarea.value = '';
            const card = getElement('#newPostCard');
            if (card) card.style.display = 'none';
        } else {
            showToast('Please write something to post.', 'warning');
        }
    }

    function handleConversationClick(e) {
        const item = e.currentTarget;
        const list = item.closest('.conversation-items');
        if (!list) return;
        const all = list.querySelectorAll('.conversation-item');
        all.forEach(el => el.classList.remove('active'));
        item.classList.add('active');
        // Simulate loading conversation detail (just show toast for demo)
        const name = item.querySelector('.conversation-info strong')?.textContent || 'Conversation';
        showToast('Opening conversation with ' + name, 'info');
    }

    function init() {
        // Theme
        const savedTheme = localStorage.getItem('imbewu-theme');
        if (savedTheme === 'dark') {
            document.documentElement.setAttribute('data-theme', 'dark');
            const icon = getElement('#darkModeBtn i');
            if (icon) icon.className = 'fas fa-sun';
        }

        // Dark mode toggle
        const darkBtn = getElement('#darkModeBtn');
        if (darkBtn) darkBtn.addEventListener('click', toggleTheme);

        // Notifications badge
        updateBadge();

        // Mark all read
        const markReadLink = getElement('.notifications-card .card-link');
        if (markReadLink && markReadLink.textContent.trim() === 'Mark all read') {
            markReadLink.addEventListener('click', markAllRead);
        }
        // Also for any other "Mark all read" links (like in inbox, but we only have one)
        const allMarkLinks = getElements('.card-link');
        for (let i = 0; i < allMarkLinks.length; i++) {
            if (allMarkLinks[i].textContent.trim() === 'Mark all read') {
                allMarkLinks[i].addEventListener('click', markAllRead);
            }
        }

        // Notification items click to mark read
        const notifItems = getElements('.notification-item');
        for (let i = 0; i < notifItems.length; i++) {
            notifItems[i].addEventListener('click', function() {
                this.classList.remove('unread');
                updateBadge();
            });
        }

        // Search
        const searchInputs = getElements('.search-container input');
        for (let i = 0; i < searchInputs.length; i++) {
            searchInputs[i].addEventListener('input', handleSearch);
            searchInputs[i].addEventListener('keydown', function(e) {
                if (e.key === 'Escape') {
                    const results = this.closest('.search-container').querySelector('.search-results');
                    if (results) results.remove();
                    this.blur();
                }
            });
        }
        // Close search on outside click
        document.addEventListener('click', function(e) {
            const containers = getElements('.search-container');
            for (let i = 0; i < containers.length; i++) {
                if (!containers[i].contains(e.target)) {
                    const res = containers[i].querySelector('.search-results');
                    if (res) res.remove();
                }
            }
        });

        // Logout
        const logoutBtn = getElement('#logoutBtn');
        if (logoutBtn) logoutBtn.addEventListener('click', handleLogout);

        // Subscription plan selection
        const planBtns = getElements('.plan-select-btn');
        for (let i = 0; i < planBtns.length; i++) {
            planBtns[i].addEventListener('click', function() {
                const planId = this.dataset.plan;
                if (planId) changePlan(planId);
            });
        }

        // Cancel subscription
        const cancelBtn = getElement('#cancelPlanBtn');
        if (cancelBtn) cancelBtn.addEventListener('click', cancelSubscription);

        // Change Plan button - scroll to plans grid
        const changePlanBtn = getElement('#changePlanBtn');
        if (changePlanBtn) {
            changePlanBtn.addEventListener('click', function() {
                const grid = getElement('.plans-grid');
                if (grid) grid.scrollIntoView({ behavior: 'smooth', block: 'center' });
            });
        }

        // Render current plan on subscription page
        renderCurrentPlan();

        // Comment toggle
        const commentToggles = getElements('.comment-toggle');
        for (let i = 0; i < commentToggles.length; i++) {
            commentToggles[i].addEventListener('click', toggleCommentSection);
        }

        // Connect buttons
        const connectBtns = getElements('.connect-btn');
        for (let i = 0; i < connectBtns.length; i++) {
            connectBtns[i].addEventListener('click', handleConnect);
        }

        // New post toggle
        const newPostBtn = getElement('#newPostBtn');
        if (newPostBtn) newPostBtn.addEventListener('click', handleNewPostToggle);
        const cancelPostBtn = getElement('#cancelPostBtn');
        if (cancelPostBtn) {
            cancelPostBtn.addEventListener('click', function() {
                const card = getElement('#newPostCard');
                if (card) card.style.display = 'none';
            });
        }
        const submitPostBtn = getElement('#submitPostBtn');
        if (submitPostBtn) submitPostBtn.addEventListener('click', submitNewPost);

        // Conversation item click
        const convItems = getElements('.conversation-item');
        for (let i = 0; i < convItems.length; i++) {
            convItems[i].addEventListener('click', handleConversationClick);
        }

        // Inbox message send (simple)
        const sendBtn = getElement('.message-input .btn-primary');
        if (sendBtn) {
            sendBtn.addEventListener('click', function() {
                const input = this.closest('.message-input').querySelector('input');
                if (input && input.value.trim()) {
                    showToast('Message sent!', 'success');
                    input.value = '';
                } else {
                    showToast('Please type a message.', 'warning');
                }
            });
        }

        // Contract accept/decline
        const acceptBtn = getElement('.contract-actions .btn-success');
        if (acceptBtn) {
            acceptBtn.addEventListener('click', function() {
                if (confirm('Are you sure you want to accept this contract offer?')) {
                    showToast('✅ Contract accepted!', 'success');
                }
            });
        }
        const declineBtn = getElement('.contract-actions .btn-danger');
        if (declineBtn) {
            declineBtn.addEventListener('click', function() {
                if (confirm('Are you sure you want to decline this contract offer?')) {
                    showToast('❌ Contract declined.', 'warning');
                }
            });
        }

        // View Contract button
        const viewContractBtn = getElement('.contract-actions .btn-outline');
        if (viewContractBtn && viewContractBtn.textContent.includes('View Contract')) {
            viewContractBtn.addEventListener('click', function(e) {
                e.preventDefault();
                showToast('📄 Opening contract PDF...', 'info');
            });
        }

        // Download Invoice
        const downloadInvoiceBtn = getElement('#downloadInvoiceBtn');
        if (downloadInvoiceBtn) {
            downloadInvoiceBtn.addEventListener('click', function(e) {
                e.preventDefault();
                showToast('📄 Generating invoice report...', 'info');
                setTimeout(function() {
                    showToast('✅ Invoice report downloaded', 'success');
                }, 1500);
            });
        }

        // Billing history download links
        const downloadLinks = getElements('.billing-history .table-link');
        for (let i = 0; i < downloadLinks.length; i++) {
            downloadLinks[i].addEventListener('click', function(e) {
                e.preventDefault();
                showToast('📄 Downloading invoice...', 'info');
            });
        }

        // Other common buttons: Edit Profile, Download Summary, New Funding Application, etc.
        const editProfileBtn = getElement('.welcome-actions .btn-primary') || getElement('.profile-card .btn-primary');
        if (editProfileBtn && editProfileBtn.textContent.includes('Edit')) {
            editProfileBtn.addEventListener('click', function() {
                showToast('✏️ Opening profile editor...', 'info');
            });
        }

        const downloadSummaryBtn = getElement('.welcome-actions .btn-outline');
        if (downloadSummaryBtn && downloadSummaryBtn.textContent.includes('Download')) {
            downloadSummaryBtn.addEventListener('click', function(e) {
                e.preventDefault();
                showToast('📊 Generating summary report...', 'info');
                setTimeout(function() {
                    showToast('✅ Report downloaded', 'success');
                }, 1500);
            });
        }

        // New Funding Application (on dashboard and funding pages)
        const newAppBtns = getElements('.welcome-actions .btn-primary');
        for (let i = 0; i < newAppBtns.length; i++) {
            if (newAppBtns[i].textContent.includes('New Funding') || newAppBtns[i].textContent.includes('New Application')) {
                newAppBtns[i].addEventListener('click', function() {
                    showToast('🚀 Opening new funding application form...', 'info');
                });
            }
        }

        // Import Data
        const importBtns = getElements('.welcome-actions .btn-outline');
        for (let i = 0; i < importBtns.length; i++) {
            if (importBtns[i].textContent.includes('Import')) {
                importBtns[i].addEventListener('click', function() {
                    showToast('📂 Opening data import wizard...', 'info');
                });
            }
        }

        // Table action buttons: Export, New, View, Edit
        const exportBtns = getElements('.table-actions .btn-outline');
        for (let i = 0; i < exportBtns.length; i++) {
            if (exportBtns[i].textContent.includes('Export')) {
                exportBtns[i].addEventListener('click', function() {
                    showToast('📊 Generating export file...', 'info');
                    setTimeout(function() {
                        showToast('✅ Export complete!', 'success');
                    }, 1200);
                });
            }
        }
        const newAppTableBtns = getElements('.table-actions .btn-primary');
        for (let i = 0; i < newAppTableBtns.length; i++) {
            if (newAppTableBtns[i].textContent.includes('New')) {
                newAppTableBtns[i].addEventListener('click', function() {
                    showToast('📝 Creating new funding application...', 'info');
                });
            }
        }

        // View and Edit links in tables
        const viewLinks = getElements('.table-link');
        for (let i = 0; i < viewLinks.length; i++) {
            if (viewLinks[i].textContent.trim() === 'View' || viewLinks[i].textContent.trim() === 'Edit') {
                viewLinks[i].addEventListener('click', function(e) {
                    e.preventDefault();
                    const action = this.textContent.trim();
                    showToast('🔍 ' + action + 'ing application...', 'info');
                });
            }
        }

        // AI Advisor buttons: Generate Full Report, Run New Analysis
        const genReport = getElement('.advisor-actions .btn-primary');
        if (genReport) {
            genReport.addEventListener('click', function() {
                showToast('📄 Generating AI report...', 'info');
                setTimeout(function() {
                    showToast('✅ Report ready for download!', 'success');
                }, 2000);
            });
        }
        const runAnalysis = getElement('.advisor-actions .btn-outline');
        if (runAnalysis) {
            runAnalysis.addEventListener('click', function() {
                showToast('🔍 Running AI analysis...', 'info');
                setTimeout(function() {
                    showToast('✅ Analysis complete!', 'success');
                }, 1800);
            });
        }

        // View All activity
        const viewAll = getElement('.activity-card .card-link');
        if (viewAll) {
            viewAll.addEventListener('click', function(e) {
                e.preventDefault();
                showToast('📋 Showing all activity...', 'info');
            });
        }

        // Refresh Status (funding page)
        const refreshBtn = getElement('.welcome-actions .btn-outline');
        if (refreshBtn && refreshBtn.textContent.includes('Refresh')) {
            refreshBtn.addEventListener('click', function() {
                showToast('🔄 Refreshing status...', 'info');
                setTimeout(function() {
                    showToast('✅ Status updated!', 'success');
                }, 1200);
            });
        }

        // Filter button (inbox)
        const filterBtn = getElement('.welcome-actions .btn-outline');
        if (filterBtn && filterBtn.textContent.includes('Filter')) {
            filterBtn.addEventListener('click', function() {
                showToast('🔽 Filter options coming soon.', 'info');
            });
        }

        // New Message (inbox)
        const newMsgBtn = getElement('.welcome-actions .btn-primary');
        if (newMsgBtn && newMsgBtn.textContent.includes('New Message')) {
            newMsgBtn.addEventListener('click', function() {
                showToast('✉️ Opening new message composer...', 'info');
            });
        }

        // Theme selector in settings
        const themeSelect = getElement('#themeSelect');
        if (themeSelect) {
            const savedThemeSetting = localStorage.getItem('imbewu-theme') || 'light';
            themeSelect.value = savedThemeSetting === 'dark' ? 'dark' : 'light';
            themeSelect.addEventListener('change', function() {
                const val = this.value;
                if (val === 'dark') {
                    document.documentElement.setAttribute('data-theme', 'dark');
                    localStorage.setItem('imbewu-theme', 'dark');
                    const icon = getElement('#darkModeBtn i');
                    if (icon) icon.className = 'fas fa-sun';
                } else {
                    document.documentElement.removeAttribute('data-theme');
                    localStorage.setItem('imbewu-theme', 'light');
                    const icon = getElement('#darkModeBtn i');
                    if (icon) icon.className = 'fas fa-moon';
                }
            });
        }

        console.log('🚀 Imbewu Invest - Script initialized');
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();