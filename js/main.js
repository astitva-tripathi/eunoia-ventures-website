/* ==========================================================================
   Eunoia Ventures Private Limited — Interactive Application Script
   Handles:
   1. Mobile Navigation Drawer
   2. Persistent 24/7 National Crisis Support Modal (accessible on all pages)
   3. Multi-Horizon Long-Run Operating Model Switcher (index.html)
   4. e-MOA Clause 3(a) Mandate Category Filter (services.html)
   5. Cognize 5-Space Architecture Explorer (services.html)
   6. Validated Institutional Partnership & Inquiry Form (contact.html)
   7. Interactive Corporate Governance & Onboarding FAQ Accordion (contact.html)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initCrisisModal();
    initHorizonTabs();
    initMandateFilter();
    initCognizeExplorer();
    initContactForm();
    initFaqAccordion();
});

/* 1. Mobile Navigation Drawer */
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

/* 2. Persistent 24/7 Indian Crisis Support Modal (Zero-Login Requirement) */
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

/* 3. Multi-Horizon Operating Model Switcher (Homepage) */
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
                } else {
                    panel.classList.add('hidden');
                }
            });
        });
    });
}

/* 4. e-MOA Clause 3(a) Operational Mandate Filter (Services Page) */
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
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });
}

/* 5. Cognize 5-Space System Architecture Explorer (Services Page) */
function initCognizeExplorer() {
    const moduleTabs = document.querySelectorAll('.module-tab');
    const detailContainer = document.getElementById('cognize-module-detail');
    if (!moduleTabs.length || !detailContainer) return;

    const modulesData = {
        today: {
            code: 'MODULE 01 / RETENTION LOOP',
            title: 'Today — Daily Engagement & Risk-Signal Triage',
            route: '/today',
            purpose:
                'Replaces high-friction diagnostic onboarding with a 30-second daily mood check-in, guided reflection prompt, AI-routed coping tool, and community digest.',
            states: ['first-time', 'not-checked-in', 'checked-in', 'elevated-risk'],
            enterpriseValue:
                'Drives high daily active retention while deterministic distress detection automatically surfaces human escalation paths on elevated signals.',
        },
        tools: {
            code: 'MODULE 02 / EVIDENCE-BASED TOOLKIT',
            title: 'Tools — Self-Guided Interventions & Opt-In Assessments',
            route: '/tools',
            purpose:
                'Consolidates breathing, grounding, cognitive reframing, sleep hygiene, exam-day protocols, multimedia resources, and opt-in standardized screenings (PHQ-9 / GAD-7 + custom) into one filterable library.',
            states: ['browsing', 'mid-exercise', 'completed', 'saved', 'assessment-results'],
            enterpriseValue:
                'Generates structured, plain-language assessment summaries routed to actionable interventions without acting as a clinical diagnosis.',
        },
        together: {
            code: 'MODULE 03 / CORE DIFFERENTIATOR',
            title: 'Together — Moderated Life-Context Peer Spaces',
            route: '/together/:space',
            purpose:
                'Pseudonymous, moderated peer communities segmented by real-life pressure contexts (UPSC, JEE/NEET, CAT, GATE, first-job transition, burnout, sleep) with supportive reactions replacing vanity likes.',
            states: ['empty-guided', 'active-feed', 'composing-with-safety-nudge', 'reported', 'muted'],
            enterpriseValue:
                'Establishes a defensible community moat with built-in content warnings, reporting pipelines, and light mentor AMA workflows.',
        },
        support: {
            code: 'MODULE 04 / ESCALATION LADDER',
            title: 'Support — Tiered Human Escalation & V2 Clinical Slot',
            route: '/support & /crisis',
            purpose:
                'Structured escalation ladder moving from self-help tools to human peer/crisis channels (Tele-MANAS, Manodarpan, KIRAN, iCall, Vandrevala), with pre-architected V2 booking for RCI/MCI-verified therapists via Razorpay.',
            states: ['normal', 'elevated-proactive', 'no-login-crisis-access'],
            enterpriseValue:
                'De-risks liability by hard-routing distress disclosures away from AI straight to verified human and government crisis infrastructure.',
        },
        you: {
            code: 'MODULE 05 / TRUST & DPDP CONTROL',
            title: 'You — Longitudinal Journey & Visible Data Governance',
            route: '/you',
            purpose:
                'Houses longitudinal mood history, completed tool logs, assessment history, notification controls, and first-class DPDP Act 2023 privacy tools (view, export, delete data, manage consent).',
            states: ['journey-view', 'consent-management', 'data-export', 'account-deletion'],
            enterpriseValue:
                'Positions data transparency as a top-level navigation trust signal for institutional buyers, regulators, and end users.',
        },
    };

    const renderModule = (key) => {
        const mod = modulesData[key];
        if (!mod) return;
        const statesHtml = mod.states
            .map(
                (st) =>
                    `<span class="inline-block font-mono text-xs px-2.5 py-1 bg-slate-100 border border-slate-200 text-slate-700 rounded">${st}</span>`
            )
            .join(' ');

        detailContainer.innerHTML = `
            <div class="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200">
                <span class="font-mono text-xs font-semibold uppercase tracking-wider text-cobalt-600">${mod.code}</span>
                <span class="font-mono text-xs px-2.5 py-1 bg-navy-900 text-white rounded">Route: ${mod.route}</span>
            </div>
            <h3 class="text-xl font-bold text-navy-900 mt-4">${mod.title}</h3>
            <p class="text-slate-600 mt-2 leading-relaxed">${mod.purpose}</p>
            <div class="mt-5">
                <p class="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Deterministic UI & Safety States</p>
                <div class="flex flex-wrap gap-2">${statesHtml}</div>
            </div>
            <div class="mt-5 p-4 bg-slate-50 border-l-4 border-tealcorp-700 rounded-r">
                <p class="text-xs font-semibold uppercase tracking-wider text-tealcorp-700">Long-Run Strategic Role</p>
                <p class="text-sm text-slate-700 mt-1">${mod.enterpriseValue}</p>
            </div>
        `;
    };

    // Initial render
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

/* 6. Validated Institutional Partnership & Inquiry Form (Contact Page) */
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
            showFeedback('Please provide a valid institutional or corporate email address.', 'error');
            return;
        }
        if (!inquiryType) {
            showFeedback('Please select a stakeholder inquiry category.', 'error');
            return;
        }
        if (message.length < 15) {
            showFeedback('Please provide at least 15 characters describing your inquiry or partnership scope.', 'error');
            return;
        }
        if (!consent) {
            showFeedback('DPDP Act 2023 explicit data-processing consent is required before submission.', 'error');
            return;
        }

        // Generate deterministic reference ID for confirmation UI
        const refId = 'EVPL-' + Math.floor(100000 + Math.random() * 900000);
        showFeedback(
            `Inquiry logged successfully (Reference: ${refId}). Thank you, ${fullName}${orgName ? ' (' + orgName + ')' : ''}. Our partnerships desk will review your ${inquiryType} request and respond to ${email} within 2 business days.`,
            'success'
        );
        form.reset();
    });

    function showFeedback(text, type) {
        feedback.classList.remove('hidden', 'bg-rose-50', 'border-rose-300', 'text-rose-800', 'bg-teal-50', 'border-teal-300', 'text-teal-900');
        if (type === 'error') {
            feedback.classList.add('bg-rose-50', 'border-rose-300', 'text-rose-800');
        } else {
            feedback.classList.add('bg-teal-50', 'border-teal-300', 'text-teal-900');
        }
        feedback.textContent = text;
        feedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

/* 7. Interactive FAQ Accordion (Contact Page) */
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
