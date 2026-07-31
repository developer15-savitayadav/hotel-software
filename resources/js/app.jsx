import './bootstrap';
import '../css/app.css';

import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { Toaster, toast } from 'react-hot-toast';
import { router } from '@inertiajs/react';
import { store } from './store';

let root;
let navigationHandler;

const appName = import.meta.env.VITE_APP_NAME || 'HotelMS';

createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : appName),
    resolve: (name) => resolvePageComponent(`./Pages/${name}.jsx`, import.meta.glob('./Pages/**/*.jsx')),
    setup({ el, App, props }) {
        if (!root) {
            root = createRoot(el);
        }

        if (navigationHandler) {
            router.off('navigate', navigationHandler);
        }

        navigationHandler = (event) => {
            const flash = event.detail.page.props.flash;
            if (flash?.success) toast.success(flash.success, { duration: 4000 });
            if (flash?.error) toast.error(flash.error, { duration: 5000 });
            if (flash?.info) toast(flash.info, { duration: 4000 });
        };
        router.on('navigate', navigationHandler);

        const flash = props.initialPage?.props?.flash;
        if (flash?.success) {
            setTimeout(() => toast.success(flash.success, { duration: 4000 }), 0);
        }
        if (flash?.error) {
            setTimeout(() => toast.error(flash.error, { duration: 5000 }), 0);
        }
        if (flash?.info) {
            setTimeout(() => toast(flash.info, { duration: 4000 }), 0);
        }

        root.render(
            <Provider store={store}>
                <App {...props} />
                <Toaster position="top-right" toastOptions={{
                    style: { fontSize: '14px' },
                    success: { iconTheme: { primary: '#2E7D32', secondary: '#fff' } },
                    error: { iconTheme: { primary: '#C4623A', secondary: '#fff' } },
                }} />
            </Provider>
        );
    },
    progress: {
        color: '#4F46E5',
    },
});
