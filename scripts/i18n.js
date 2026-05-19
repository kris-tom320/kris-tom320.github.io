/* ============================================
   i18n — Bilingual translation (en / zh)
   + tileDetails: structured data per tile
   ============================================ */

(function () {
    'use strict';

    const translations = {
        en: {
            'nav.home': 'Home',
            'nav.about': 'About',
            'nav.experience': 'Experience',
            'nav.focus': 'Focus',
            'nav.campus': 'Campus',
            'nav.contact': 'Contact',

            'hero.eyebrow': "Hello, I'm Atticus",
            'hero.title1': 'Build for growth,',
            'hero.title2': 'powered by AI.',
            'hero.subtitle': 'Growth product intern · AI power user · cross-border explorer.',

            'tile.about.eyebrow': 'About',
            'tile.about.title': 'The story',
            'tile.about.sub': '21 · Materials → Product',

            'tile.experience.eyebrow': 'Experience',
            'tile.experience.title': 'ZMO.AI · Yuedongquan',
            'tile.experience.sub': 'Real metrics, real outcomes.',

            'tile.focus.eyebrow': 'Focus',
            'tile.focus.title': 'Where I live',
            'tile.focus.sub': 'AI · Global · Growth',

            'tile.stats.eyebrow': 'By the numbers',
            'tile.stats.title': 'Compounding results',
            'tile.stats.sub': '$8K · 156.9% · $31K',

            'tile.campus.eyebrow': 'Campus',
            'tile.campus.title': 'Beyond the resume',
            'tile.campus.sub': 'Leadership in action',

            'tile.contact.eyebrow': 'Contact',
            'tile.contact.title': "Let's build",
            'tile.contact.sub': 'Open to internships',

            'detail.metrics': 'Key Numbers',
            'detail.highlights': 'Highlights',

            'footer.copy': '© 2026 Atticus Chen. All rights reserved.',
            'footer.made': 'Made in Nanchang'
        },

        zh: {
            'nav.home': '首页',
            'nav.about': '关于',
            'nav.experience': '经历',
            'nav.focus': '方向',
            'nav.campus': '校园',
            'nav.contact': '联系',

            'hero.eyebrow': '你好，我是 Atticus（陈志强）',
            'hero.title1': '用数据驱动增长，',
            'hero.title2': '用 AI 重新定义效率。',
            'hero.subtitle': '增长产品实习生 · AI 工具重度用户 · 跨境出海探索者。',

            'tile.about.eyebrow': '关于我',
            'tile.about.title': '我的故事',
            'tile.about.sub': '21 岁 · 工科 → 产品',

            'tile.experience.eyebrow': '实习经历',
            'tile.experience.title': 'ZMO.AI · 悦动圈',
            'tile.experience.sub': '真实数据，真实结果。',

            'tile.focus.eyebrow': '关注方向',
            'tile.focus.title': '我聚焦的领域',
            'tile.focus.sub': 'AI · 出海 · 增长',

            'tile.stats.eyebrow': '数据亮点',
            'tile.stats.title': '可复利的结果',
            'tile.stats.sub': '$8K · 156.9% · $31K',

            'tile.campus.eyebrow': '校园经历',
            'tile.campus.title': '简历之外',
            'tile.campus.sub': '在做事中习得',

            'tile.contact.eyebrow': '联系',
            'tile.contact.title': '一起做点真东西',
            'tile.contact.sub': '开放实习机会',

            'detail.metrics': '关键数据',
            'detail.highlights': '亮点',

            'footer.copy': '© 2026 陈志强 (Atticus). 版权所有。',
            'footer.made': '南昌制造'
        }
    };

    const tileDetails = {
        en: {
            about: {
                eyebrow: 'About',
                title: 'Engineering mindset, product obsession.',
                subtitle: "I'm Atticus, a 21-year-old undergrad in Materials Engineering at Nanchang Hangkong University, College of Science & Technology. My passion lives at the intersection of AI products, cross-border growth, and data-driven strategy.",
                bullets: [
                    "I don't talk about products on paper — I sharpen myself in real metrics and real outcomes.",
                    'Engineering training gave me logical rigor and data intuition — useful for abstracting product needs and isolating key variables.',
                    'I stay sharp on AI trends, especially around overseas growth playbooks for AI tool products.',
                    'Open to product / growth internships, available immediately, 6-month commitment.'
                ],
                tags: ['AI Products', 'Cross-border', 'Growth', 'Data-driven']
            },
            experience: {
                eyebrow: 'Experience',
                title: 'Two internships. Real metrics.',
                subtitle: 'From overseas AI ad operations to TikTok-shop cross-border commerce — same playbook: data in, decisions out, outcomes that compound.',
                tags: ['Meta Ads', 'Funnel Analysis', 'A/B Testing', 'TikTok Shop'],
                bullets: [
                    { title: 'ZMO.AI · Growth Product Intern (2025.12 — Present).', text: 'Owned a Meta Ads account with peak daily spend of $8,000 and 156.9% ROI. Discovered and shipped a new product feature that drove $31,000 in growth within one week (160.5% ROI). Ran A/B tests across creatives, audiences and geographies; weekly funnel reviews of CTR / CPI / PR / ROI.' },
                    { title: 'Yuedongquan · Cross-Border Product Assistant (2025.06 — 2025.09).', text: 'Operated 4 TikTok Shops covering 1,000+ SKUs at 98% inventory accuracy. Authored a Cross-Border User Demand report that lifted average order value by 15%. Optimized creatives — completion rate +20%, CTR +25%, top video ROI 5.2.' }
                ],
                metrics: [
                    { value: '$8K', label: 'Peak daily ad spend' },
                    { value: '156.9%', label: 'Top campaign ROI' },
                    { value: '$31K', label: 'Weekly growth from new feature' },
                    { value: '1,000+', label: 'SKUs operated' }
                ]
            },
            focus: {
                eyebrow: 'Focus',
                title: 'Four directions where I live.',
                subtitle: 'Where I invest my time, attention, and curiosity.',
                bullets: [
                    { title: 'AI Products.', text: 'LLM applications, overseas growth playbooks for AI tools, AIGC content production at scale.' },
                    { title: 'Going Global.', text: 'TikTok ecosystem, cross-border e-commerce, overseas user growth.' },
                    { title: 'Growth Strategy.', text: 'Data-driven iteration, ad optimization, conversion funnels.' },
                    { title: 'Industry Signals.', text: 'Tracking the leading edge where AI meets cross-border markets — turning signal into product opportunities.' }
                ]
            },
            stats: {
                eyebrow: 'By the numbers',
                title: 'Results that compound.',
                subtitle: 'Quantitative outcomes from two internships.',
                metrics: [
                    { value: '$8K', label: 'Peak daily ad spend' },
                    { value: '156.9%', label: 'Top campaign ROI' },
                    { value: '$31K', label: 'Weekly new-feature growth' },
                    { value: '160.5%', label: 'New-feature ROI' },
                    { value: '1,000+', label: 'SKUs operated' },
                    { value: '98%', label: 'Inventory accuracy' },
                    { value: '+15%', label: 'AOV lift' },
                    { value: '5.2', label: 'Top single-video ROI' }
                ]
            },
            campus: {
                eyebrow: 'Campus',
                title: 'Beyond the resume.',
                subtitle: 'Leadership and execution, learned by doing.',
                bullets: [
                    { title: 'Class President.', text: 'Coordinating class affairs and large-scale events; orchestrating cross-functional resources and solving the unexpected under pressure.' },
                    { title: 'Student Union · Activities Lead.', text: 'Designed a welcome gala for 2,000+ freshmen. Surveyed 500+ new students; final attendance 85%, satisfaction 4.5 / 5.0.' },
                    { title: 'Languages.', text: 'CET-4 & CET-6 passed — comfortable using English as a working language.' }
                ],
                metrics: [
                    { value: '2,000+', label: 'Freshmen reached' },
                    { value: '85%', label: 'Event attendance' },
                    { value: '4.5/5', label: 'Satisfaction rating' }
                ]
            },
            contact: {
                eyebrow: 'Contact',
                title: "Let's build something together.",
                subtitle: 'Actively seeking product / growth internships. Available immediately. 6-month commitment.',
                bullets: [
                    'Email: 30235036669@qq.com',
                    'Phone: +86 191 2674 2972',
                    'Open to AI · cross-border · growth roles in particular.'
                ],
                ctas: [
                    { label: '30235036669@qq.com', href: 'mailto:30235036669@qq.com' },
                    { label: '+86 191 2674 2972', href: 'tel:+8619126742972' }
                ]
            }
        },
        zh: {
            about: {
                eyebrow: '关于我',
                title: '理工科思维，产品执念。',
                subtitle: '我是 Atticus（陈志强），21 岁，南昌航空大学科技学院金属材料工程在读。我的热情聚焦在 AI 产品、跨境出海与数据驱动增长的交汇处。',
                bullets: [
                    '我不在纸上谈产品，我在真实的数据和结果里磨砺自己。',
                    '理工科训练打磨严谨的逻辑思维和数据直觉，让我能在复杂产品场景中快速抽象核心需求、找到关键变量。',
                    '持续追踪 AI 工具产品在海外市场的增长逻辑，对 AI × 出海交叉地带保持高度敏感。',
                    '正在积极寻找产品 / 增长方向实习机会，可立即到岗，实习时长 6 个月。'
                ],
                tags: ['AI 产品', '跨境出海', '增长', '数据驱动']
            },
            experience: {
                eyebrow: '实习经历',
                title: '两段实习，真实数据。',
                subtitle: '从海外 AI 广告投放到 TikTok 跨境电商——同一套打法：数据进，决策出，结果可以复利。',
                tags: ['Meta 广告', '漏斗分析', 'A/B 测试', 'TikTok 小店'],
                bullets: [
                    { title: 'ZMO.AI · 增长产品实习生（2025.12 — 至今）。', text: '独立管理 Meta 广告账户，最高日消耗 $8,000，ROI 156.9%。主导发现并落地的产品新需求，上线一周最高带来 $31,000 增长（ROI 160.5%）。围绕素材、人群、国家维度开展 A/B 测试；每周复盘 CTR / CPI / PR / ROI 漏斗。' },
                    { title: '悦动圈 · 跨境产品助理（2025.06 — 2025.09）。', text: '运营 4 个 TikTok 小店（1 本土 + 3 跨境），覆盖 1,000+ SKU，库存准确率 98%。撰写《跨境用户需求分析》报告，客单价提升 15%；完播率 +20%、CTR +25%、最高单条视频 ROI 5.2。' }
                ],
                metrics: [
                    { value: '$8K', label: '最高日消耗' },
                    { value: '156.9%', label: '最高广告 ROI' },
                    { value: '$31K', label: '新需求一周增长' },
                    { value: '1,000+', label: '管理 SKU' }
                ]
            },
            focus: {
                eyebrow: '关注方向',
                title: '四个我聚焦的方向。',
                subtitle: '我把时间、注意力和好奇心投入这四个方向。',
                bullets: [
                    { title: 'AI 产品。', text: '大模型应用，AI 工具产品的海外增长逻辑，AIGC 内容规模化生产。' },
                    { title: '出海产品。', text: 'TikTok 生态、跨境电商、海外用户增长。' },
                    { title: '增长策略。', text: '数据驱动的产品迭代、广告投放优化、用户转化漏斗。' },
                    { title: '行业信号。', text: '追踪 AI × 出海交叉地带的前沿动态，把信号转化为产品机会。' }
                ]
            },
            stats: {
                eyebrow: '数据亮点',
                title: '可复利的结果。',
                subtitle: '两段实习中的可量化产出。',
                metrics: [
                    { value: '$8K', label: '最高日消耗' },
                    { value: '156.9%', label: '最高广告 ROI' },
                    { value: '$31K', label: '新需求一周增长' },
                    { value: '160.5%', label: '新需求 ROI' },
                    { value: '1,000+', label: '管理 SKU' },
                    { value: '98%', label: '库存准确率' },
                    { value: '+15%', label: '客单价提升' },
                    { value: '5.2', label: '最高单条视频 ROI' }
                ]
            },
            campus: {
                eyebrow: '校园经历',
                title: '简历之外的我。',
                subtitle: '在做事中习得的领导力与执行力。',
                bullets: [
                    { title: '班长。', text: '统筹班级事务与大型活动流程，协调多方资源，在压力下解决突发问题。' },
                    { title: '校学生会 · 活动部部长。', text: '主导策划 2,000+ 人迎新晚会，前期调研 500+ 新生需求，最终参与率 85%，满意度 4.5 / 5.0。' },
                    { title: '语言能力。', text: 'CET-4、CET-6 已通过——英语可作为工作语言。' }
                ],
                metrics: [
                    { value: '2,000+', label: '迎新晚会参与人数' },
                    { value: '85%', label: '活动参与率' },
                    { value: '4.5/5', label: '满意度评分' }
                ]
            },
            contact: {
                eyebrow: '联系',
                title: '一起做点真东西。',
                subtitle: '正在积极寻找产品 / 增长方向实习机会，可立即到岗，实习时长 6 个月。',
                bullets: [
                    '邮箱：30235036669@qq.com',
                    '电话：+86 191 2674 2972',
                    '尤其期待 AI、跨境、增长方向的机会。'
                ],
                ctas: [
                    { label: '30235036669@qq.com', href: 'mailto:30235036669@qq.com' },
                    { label: '+86 191 2674 2972', href: 'tel:+8619126742972' }
                ]
            }
        }
    };

    const STORAGE_KEY = 'aurora-lang';
    const DEFAULT_LANG = 'en';

    function getInitialLang() {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored && translations[stored]) return stored;
        return DEFAULT_LANG;
    }

    function applyLang(lang) {
        const dict = translations[lang];
        if (!dict) return;
        document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (dict[key] !== undefined) el.textContent = dict[key];
        });

        document.querySelectorAll('[data-i18n-html]').forEach(el => {
            const key = el.getAttribute('data-i18n-html');
            if (dict[key] !== undefined) el.innerHTML = dict[key];
        });

        const toggle = document.getElementById('langToggle');
        if (toggle) {
            const zhEl = toggle.querySelector('.lang-zh');
            const enEl = toggle.querySelector('.lang-en');
            if (zhEl && enEl) {
                zhEl.classList.toggle('active', lang === 'zh');
                enEl.classList.toggle('active', lang === 'en');
            }
        }

        localStorage.setItem(STORAGE_KEY, lang);
        window.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
    }

    function getCurrentLang() {
        return localStorage.getItem(STORAGE_KEY) || DEFAULT_LANG;
    }

    function init() {
        applyLang(getInitialLang());
        const toggle = document.getElementById('langToggle');
        if (toggle) {
            toggle.addEventListener('click', () => {
                const cur = getCurrentLang();
                applyLang(cur === 'zh' ? 'en' : 'zh');
            });
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    window.AuroraI18n = { applyLang, translations, tileDetails, getCurrentLang };
})();
