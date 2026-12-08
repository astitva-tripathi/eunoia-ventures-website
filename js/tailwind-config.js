/* ==========================================================================
   Eunoia Ventures Private Limited | Tailwind CSS Configuration
   Custom design tokens loaded alongside Tailwind Play CDN for zero-build
   deployment on GitHub Pages.
   ========================================================================== */

tailwind.config = {
    theme: {
        extend: {
            colors: {
                ink: {
                    950: '#070C16',
                    900: '#0B1220',
                    800: '#111C2F',
                    700: '#1E293B',
                },
                cobalt: {
                    700: '#1E40AF',
                    600: '#2563EB',
                    500: '#3B82F6',
                    50:  '#EFF6FF',
                },
                tealbrand: {
                    700: '#0F766E',
                    600: '#0D9488',
                    500: '#14B8A6',
                    50:  '#F0FDFA',
                },
                surface: '#F8FAFC',
                hairline: '#E2E8F0',
                crisis: '#BE123C',
            },
            fontFamily: {
                sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
                mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
            },
            boxShadow: {
                soft: '0 4px 20px -4px rgba(11, 18, 32, 0.06)',
                elevated: '0 14px 36px -12px rgba(11, 18, 32, 0.14)',
            },
        },
    },
};
