/* ==========================================================================
   Eunoia Ventures Private Limited — Tailwind CSS Configuration
   Loaded before/alongside Tailwind Play CDN so GitHub Pages requires zero
   build tooling while maintaining a disciplined corporate design system.
   ========================================================================== */

tailwind.config = {
    theme: {
        extend: {
            colors: {
                navy: {
                    950: '#060D18',
                    900: '#091322',
                    800: '#0F172A',
                    700: '#1E293B',
                },
                cobalt: {
                    700: '#1E40AF',
                    600: '#1D4ED8',
                    500: '#2563EB',
                    50:  '#EFF6FF',
                },
                tealcorp: {
                    700: '#0F766E',
                    600: '#0D9488',
                    50:  '#F0FDFA',
                },
                slatebg: '#F8FAFC',
                hairline: '#E2E8F0',
                crisis: '#BE123C',
            },
            fontFamily: {
                sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
                mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
            },
        },
    },
};
