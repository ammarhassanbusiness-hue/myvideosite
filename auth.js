const SUPABASE_URL = 'https://hazzxvtgwarmvikrjksi.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_dJJZqIfdf2cAAXVLHV_6mg_iwIwdEbC';
const ADMIN_EMAIL = 'ammarhassanbusiness@gmail.com';

const supabaseClient = (window.supabase && typeof window.supabase.createClient === 'function')
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    : null;

function getAppUrl(fileName = 'index.html') {
    const base = window.location.href.split('#')[0].split('?')[0];
    const folder = base.endsWith('/') ? base : base.substring(0, base.lastIndexOf('/') + 1);
    return folder + fileName;
}

function showToast(message, type = 'info') {
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        container.className = 'fixed bottom-5 right-5 z-[100] flex flex-col gap-2 pointer-events-none';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    const colors = {
        info: 'bg-[#1f1f24] border-[#2d2d35] text-white',
        success: 'bg-emerald-950/95 border-emerald-500/40 text-emerald-200',
        error: 'bg-rose-950/95 border-rose-500/40 text-rose-200'
    };
    toast.className = `pointer-events-auto px-4 py-2.5 rounded-xl border shadow-xl text-sm font-medium ${colors[type] || colors.info}`;
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transition = 'opacity 0.25s ease';
        setTimeout(() => toast.remove(), 250);
    }, 3000);
}
