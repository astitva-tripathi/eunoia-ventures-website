/* ==========================================================================
   Eunoia Ventures Private Limited | Interactive Application Script (main.js)
   Handles:
   1. Sticky Header Scroll Shadow & Back-to-Top Control
   2. Scroll-Reveal Section Transitions (IntersectionObserver)
   3. Mobile Navigation Drawer
   4. Persistent 24/7 Indian Crisis Support Modal (accessible on every page)
   5. Three-Horizon Long-Run Operating Model Switcher (index.html)
   6. Chartered e-MOA Business Vertical Filter (services.html)
   7. Cognize Five-Space Architecture Explorer with cognize.life links (services.html)
   8. Institutional Partnership Form Validation (contact.html)
   9. Smooth FAQ Accordion (contact.html)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initHeaderScroll();
    initBackToTop();
    initScrollReveal();
    initMobileMenu();
    initCrisisModal();
    initHorizonTabs();
    initMandateFilter();
    initCognizeExplorer();
    initContactForm();
    initFaqAccordion();
});

/* 1. Sticky Header Scroll Elevation */
function initHeaderScroll() {
    const header = document.getElementById('site-header');
    if (!header) return;

    const updateHeader = () => {
        if (window.scrollY > 16) {
            header.classList.add('is-scrolled');
        } else {
            header.classList.remove('is-scrolled');
        }
    };

    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
}

/* 2. Floating Back-to-Top Button */
function initBackToTop() {
    const btn = document.getElementById('back-to-top');
    if (!btn) return;

    window.addEventListener(
        'scroll',
        () => {
            if (window.scrollY > 420) {
                btn.classList.add('show');
            } else {
                btn.classList.remove('show');
            }
        },
        { passive: true }
    );

    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

/* 3. Smooth Scroll Reveal via IntersectionObserver */
function initScrollReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    if (!('IntersectionObserver' in window)) {
        items.forEach((el) => el.classList.add('is-visible'));
        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    items.forEach((el) => observer.observe(el));
}

/* 4. Mobile Navigation Drawer */
function initMobileMenu() {
    const toggleBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    if (!toggleBtn || !mobileMenu) return;

    toggleBtn.addEventListener('click', () => {
        const isHidden = mobileMenu.classList.contains('hidden');
        mobileMenu.classList.toggle('hidden');
        toggleBtn.setAttribute('aria-expanded', String(isHidden));
    });
}

/* 5. Persistent 24/7 Indian Crisis Support Modal (Zero-Login Layer) */
function initCrisisModal() {
    const modal = document.getElementById('crisis-modal');
    const openBtns = document.querySelectorAll('[data-open-crisis]');
    const closeBtns = document.querySelectorAll('[data-close-crisis]');
    if (!modal) return;

    const openModal = () => {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        document.body.style.overflow = '';
    };

    openBtns.forEach((btn) => btn.addEventListener('click', openModal));
    closeBtns.forEach((btn) => btn.addEventListener('click', closeModal));

    modal.addEventListener('click', (event) => {
        if (event.target === modal) closeModal();
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && !modal.classList.contains('hidden')) {
            closeModal();
        }
    });
}

/* 6. Three-Horizon Operating Model Switcher (index.html) */
function initHorizonTabs() {
    const tabs = document.querySelectorAll('.horizon-tab');
    const panels = document.querySelectorAll('.horizon-panel');
    if (!tabs.length || !panels.length) return;

    tabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            const targetId = tab.getAttribute('data-horizon');

            tabs.forEach((t) => {
                t.classList.remove('is-active');
                t.setAttribute('aria-selected', 'false');
            });
            tab.classList.add('is-active');
            tab.setAttribute('aria-selected', 'true');

            panels.forEach((panel) => {
                if (panel.getAttribute('data-horizon-panel') === targetId) {
                    panel.classList.remove('hidden');
                    panel.classList.remove('panel-animate');
                    void panel.offsetWidth;
                    panel.classList.add('panel-animate');
                } else {
                    panel.classList.add('hidden');
                }
            });
        });
    });
}

/* 7. Chartered e-MOA Business Vertical Filter (services.html) */
function initMandateFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const mandateCards = document.querySelectorAll('.mandate-card');
    if (!filterBtns.length || !mandateCards.length) return;

    filterBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            const category = btn.getAttribute('data-filter');

            filterBtns.forEach((b) => b.classList.remove('is-active'));
            btn.classList.add('is-active');

            mandateCards.forEach((card) => {
                const cardCat = card.getAttribute('data-category');
                if (category === 'all' || cardCat === category) {
                    card.classList.remove('hidden');
                    card.classList.remove('panel-animate');
                    void card.offsetWidth;
                    card.classList.add('panel-animate');
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });
}

/* 8. Cognize Five-Space Architecture Explorer (services.html) */
function initCognizeExplorer() {
    const moduleTabs = document.querySelectorAll('.module-tab');
    const detailContainer = document.getElementById('cognize-module-detail');
    if (!moduleTabs.length || !detailContainer) return;

    const modulesData = {
        today: {
            code: 'MODULE 01 / DAILY CHECK-IN',
            title: 'Today: Daily Reflection and Early Triage',
            route: '/today',
            purpose:
                'Instead of putting users through long clinical questionnaires on day one, Today opens with a 30-second mood check-in, a short reflection prompt, one suggested coping exercise, and a quick look at active community threads.',
            states: ['first-time', 'not-checked-in', 'checked-in', 'elevated-risk'],
            enterpriseValue:
                'Encourages steady daily return visits without guilt-based gamification. Whenever a check-in signals acute distress, the interface immediately brings human crisis support to the front.',
        },
        tools: {
            code: 'MODULE 02 / COPING TOOLKIT',
            title: 'Tools: Self-Guided Exercises and Opt-In Screenings',
            route: '/tools',
            purpose:
                'Combines practical coping tools (breathing, grounding, cognitive reframing, sleep routines, and exam-day kits) with videos, articles, and opt-in standardized screenings based on PHQ-9 and GAD-7.',
            states: ['browsing', 'mid-exercise', 'completed', 'saved', 'assessment-results'],
            enterpriseValue:
                'Turns screening responses into clear, plain-language summaries that guide users toward relevant tools, peer circles, or human professionals without acting as a medical diagnosis.',
        },
        together: {
            code: 'MODULE 03 / CORE DIFFERENTIATOR',
            title: 'Together: Moderated Life-Context Peer Spaces',
            route: '/together/:space',
            purpose:
                'Provides pseudonymous, moderated peer groups organized around real pressure points such as UPSC, JEE/NEET, CAT, GATE, first-job transitions, burnout, and sleep. Supportive reactions replace vanity like counts.',
            states: ['empty-guided', 'active-feed', 'safety-nudge-composer', 'reported', 'muted'],
            enterpriseValue:
                'Builds a durable community advantage supported by content-warning toggles, clear reporting tools, and light mentor AMA sessions.',
        },
        support: {
            code: 'MODULE 04 / HUMAN ESCALATION',
            title: 'Support: Tiered Escalation and V2 Clinical Care',
            route: '/support and /crisis',
            purpose:
                'Lays out a clear step-up path from self-help resources to verified Indian helplines (Tele-MANAS, Manodarpan, KIRAN, iCall, Vandrevala), alongside a dedicated V2 booking slot for RCI and MCI verified therapists via Razorpay.',
            states: ['normal', 'elevated-proactive', 'no-login-crisis-access'],
            enterpriseValue:
                'Protects users and institutions by hard-routing crisis disclosures directly to trained humans and public emergency lines with zero AI improvisation.',
        },
        you: {
            code: 'MODULE 05 / TRANSPARENCY & DPDP',
            title: 'You: Personal History and Visible Data Controls',
            route: '/you',
            purpose:
                'Brings together personal mood history, completed tools, assessment records, theme settings, and first-class DPDP Act 2023 privacy tools so users can view, export, or delete their data at any time.',
            states: ['journey-view', 'consent-management', 'data-export', 'account-deletion'],
            enterpriseValue:
                'Places user privacy right in the primary navigation rather than hiding it in fine print, building trust with students, parents, and university administrators.',
        },
    };

    const renderModule = (key) => {
        const mod = modulesData[key];
        if (!mod) return;

        const statesHtml = mod.states
            .map(
                (st) =>
                    `<span class="inline-block font-mono text-xs px-2.5 py-1 bg-slate-100 border border-slate-200 text-slate-700 rounded-md">${st}</span>`
            )
            .join(' ');

        detailContainer.innerHTML = `
            <div class="panel-animate">
                <div class="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200">
                    <span class="font-mono text-xs font-semibold uppercase tracking-wider text-cobalt-600">${mod.code}</span>
                    <span class="font-mono text-xs px-2.5 py-1 bg-ink-900 text-white rounded-md">Route: ${mod.route}</span>
                </div>
                <h3 class="text-xl font-bold text-ink-900 mt-4">${mod.title}</h3>
                <p class="text-slate-600 mt-2.5 leading-relaxed text-sm sm:text-base">${mod.purpose}</p>
                <div class="mt-5">
                    <p class="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Key Product and Safety States</p>
                    <div class="flex flex-wrap gap-2">${statesHtml}</div>
                </div>
                <div class="mt-5 p-4 bg-slate-50 border-l-4 border-tealbrand-600 rounded-r-lg">
                    <p class="text-xs font-semibold uppercase tracking-wider text-tealbrand-700">Why It Matters Long Term</p>
                    <p class="text-sm text-slate-700 mt-1 leading-relaxed">${mod.enterpriseValue}</p>
                </div>
                <div class="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                    <span class="text-xs text-slate-500">Part of the unified <a href="https://cognize.life" target="_blank" rel="noopener noreferrer" class="cognize-link">Cognize</a> platform experience.</span>
                    <a href="https://cognize.life" target="_blank" rel="noopener noreferrer" class="btn-teal">
                        Visit cognize.life &#8599;
                    </a>
                </div>
            </div>
        `;
    };

    renderModule('today');

    moduleTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            const modKey = tab.getAttribute('data-module');
            moduleTabs.forEach((t) => {
                t.classList.remove('is-active');
                t.setAttribute('aria-selected', 'false');
            });
            tab.classList.add('is-active');
            tab.setAttribute('aria-selected', 'true');
            renderModule(modKey);
        });
    });
}

/* 9. Institutional Partnership Form Validation (contact.html) */
function initContactForm() {
    const form = document.getElementById('institutional-inquiry-form');
    const feedback = document.getElementById('form-feedback');
    if (!form || !feedback) return;

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        const fullName = form.querySelector('#full_name').value.trim();
        const orgName = form.querySelector('#organization').value.trim();
        const email = form.querySelector('#work_email').value.trim();
        const inquiryType = form.querySelector('#inquiry_type').value;
        const message = form.querySelector('#message').value.trim();
        const consent = form.querySelector('#dpdp_consent').checked;

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (fullName.length < 2) {
            showFeedback('Please enter your full name (at least 2 characters).', 'error');
            return;
        }
        if (!emailPattern.test(email)) {
            showFeedback('Please enter a valid work or institutional email address.', 'error');
            return;
        }
        if (!inquiryType) {
            showFeedback('Please choose an inquiry category from the dropdown.', 'error');
            return;
        }
        if (message.length < 15) {
            showFeedback('Please share a brief note of at least 15 characters about your request.', 'error');
            return;
        }
        if (!consent) {
            showFeedback('Please confirm your DPDP Act 2023 data processing consent before submitting.', 'error');
            return;
        }

        const refId = 'EVPL-' + Math.floor(100000 + Math.random() * 900000);
        showFeedback(
            `Inquiry recorded (Reference: ${refId}). Thank you, ${fullName}${orgName ? ' from ' + orgName : ''}. Our team has received your ${inquiryType} inquiry and will follow up at ${email} within two working days.`,
            'success'
        );
        form.reset();
    });

    function showFeedback(text, type) {
        feedback.classList.remove(
            'hidden',
            'bg-rose-50',
            'border-rose-300',
            'text-rose-800',
            'bg-teal-50',
            'border-teal-300',
            'text-teal-900'
        );
        if (type === 'error') {
            feedback.classList.add('bg-rose-50', 'border-rose-300', 'text-rose-800');
        } else {
            feedback.classList.add('bg-teal-50', 'border-teal-300', 'text-teal-900');
        }
        feedback.textContent = text;
        feedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

/* 10. Smooth FAQ Accordion (contact.html) */
function initFaqAccordion() {
    const triggers = document.querySelectorAll('.faq-trigger');
    if (!triggers.length) return;

    triggers.forEach((btn) => {
        btn.addEventListener('click', () => {
            const item = btn.closest('.faq-item');
            const isOpen = item.classList.contains('open');

            document.querySelectorAll('.faq-item').forEach((el) => {
                el.classList.remove('open');
                el.querySelector('.faq-trigger')?.setAttribute('aria-expanded', 'false');
            });

            if (!isOpen) {
                item.classList.add('open');
                btn.setAttribute('aria-expanded', 'true');
            }
        });
    });
}
