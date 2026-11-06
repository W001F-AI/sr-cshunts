/**
 * ORANGE ENCYCLOPEDIA - CAPSULE MODULE (2026 OFFICIAL AUDIT SHEET)
 * Comprehensive Field Guidelines for CX & Quality Visits
 */

(function() {
    'use strict';

    // 24 Official Items transcribed from the Orange Visits Sheet + Latest Updates
    const CAPSULE_DATA = [
        {
            id: 'qmatic-facade',
            category: 'store',
            categoryLabel: 'الفرع والمظهر',
            title: 'Qmatic & Facade',
            badge: 'واجهة وصالة الفرع',
            scriptEn: 'adjusted date & time & screen + اليافطة منورة',
            arabicAction: 'التأكد من إضاءة يافطة الفرع بالكامل + ضبط التاريخ والوقت والشاشات ونظام الـ Qmatic.',
            tags: ['Qmatic', 'Facade', 'شاشة', 'اليافطة', 'وقت'],
            isSpoken: false
        },
        {
            id: 'appearance',
            category: 'store',
            categoryLabel: 'الفرع والمظهر',
            title: 'Appearance',
            badge: 'الهندام والمظهر',
            scriptEn: 'Uniform + Name tag',
            arabicAction: 'الالتزام التام بالزي الرسمي لشركة أورنج (Uniform) مكوي ونظيف + ارتداء كارنيه الاسم (Name Tag) في مكان بارز.',
            tags: ['Uniform', 'Name tag', 'يونيفورم', 'كارنيه', 'مظهر'],
            isSpoken: false
        },
        {
            id: 'welcome-script',
            category: 'scripts',
            categoryLabel: 'السكربتات والمحادثة',
            title: 'Scripts (Welcome & Upsell)',
            badge: 'سكربت الترحيب الإلزامي',
            scriptEn: 'Mandatory Scripts for upselling (MNP / DSL / OC / Max it)',
            spokenText: 'صباح / مساء الخير - أقدر أساعد حضرتك إزاي؟',
            arabicAction: 'استقبال العميل بالترحيب الإلزامي + تطبيق سكربتات البيع والترقية لخدمات (MNP / DSL / Orange Cash / Max it).',
            tags: ['Welcome', 'Upsell', 'صباح الخير', 'مساء الخير', 'MNP', 'DSL', 'OC', 'Max it'],
            isSpoken: true
        },
        {
            id: 'freemax',
            category: 'scripts',
            categoryLabel: 'السكربتات والمحادثة',
            title: 'Free Max',
            badge: 'باقات فري ماكس',
            scriptEn: 'NEW Free Max chitchat is available in all station',
            arabicAction: 'ورقة ونصوص محادثة فري ماكس الجديدة متاحة في كل محطة خدمة (Station) + شرح كل مميزات الباقة للعميل بالتفصيل.',
            tags: ['Free Max', 'فريك ماكس', 'chitchat', 'شرح'],
            isSpoken: false
        },
        {
            id: 'postpaid-nba',
            category: 'scripts',
            categoryLabel: 'السكربتات والمحادثة',
            title: 'Postpaid + NBA',
            badge: 'الفواتير وعروض NBA',
            scriptEn: 'New Postpaid chitchat and offers on every station',
            arabicAction: 'نصوص محادثة الفاتورة وعروض الـ NBA متوفرة في كل محطة خدمة + شرح كافة المزايا والعروض للعميل.',
            tags: ['Postpaid', 'NBA', 'فاتورة', 'عروض'],
            isSpoken: false
        },
        {
            id: 'super-max-250',
            category: 'offers',
            categoryLabel: 'الباقات والعروض',
            title: 'Super Max 250',
            badge: 'تعريفة فواتير جديدة',
            scriptEn: 'New Postpaid tariff - 14500 units (calls and net)',
            arabicAction: 'باقة الفواتير الجديدة سوبر ماكس 250: تمنح العميل 14,500 وحدة تستخدم للمكالمات والإنترنت.',
            tags: ['Super Max', '250', '14500', 'وحدات', 'Postpaid'],
            isSpoken: false
        },
        {
            id: 'max-it',
            category: 'scripts',
            categoryLabel: 'السكربتات والمحادثة',
            title: 'Max it (تطبيق أورنج)',
            badge: 'تطبيق Max it الجديد',
            scriptEn: 'upsell Max it with each customer',
            spokenText: 'ممكن أنزل لحضرتك تطبيق Max it الجديد لإدارة خطك وشحن الرصيد ومتابعة استهلاكك ومكافآت تحويشة بكل سهولة',
            arabicAction: 'ترشيح وتفعيل تطبيق Max it (الاسم الجديد لتطبيق أورنج) مع كل عميل يدخل الفرع وشرح مزايا إدارة الخط، استبدال مكافآت تحويشة، وشحن الرصيد.',
            tags: ['Max it', 'My Orange', 'تطبيق', 'upsell', 'ماكس ات'],
            isSpoken: true
        },
        {
            id: 'esim',
            category: 'operations',
            categoryLabel: 'العمليات والخدمات',
            title: 'ESIM',
            badge: 'الشريحة الإلكترونية',
            scriptEn: 'دايماً موجودة حتى لو الـ stock zero',
            spokenText: 'ممكن أساعدك نعملها عن طريق تطبيق Max it',
            arabicAction: 'شريحة الـ ESIM متوفرة ومتاحة دائماً للعملاء حتى في حالة نفاد المخزون الورقي (Stock Zero)؛ يتم توجيه العميل ومساعدته لإصدارها وتفعيلها عبر تطبيق Max it.',
            tags: ['ESIM', 'شريحة إلكترونية', 'Max it', 'Stock zero'],
            isSpoken: true
        },
        {
            id: 'sim-swap',
            category: 'operations',
            categoryLabel: 'العمليات والخدمات',
            title: 'Sim SWAP',
            badge: 'استبدال الشريحة',
            scriptEn: 'Free 1st time FROM 3G to 4G / 20 LE For 4G to 4G',
            arabicAction: 'استبدال الشريحة مجاناً (Free) لأول مرة عند الترقية من 3G إلى 4G | تكلفة 20 جنيه للاستبدال من 4G إلى 4G.',
            tags: ['Sim swap', 'استبدال', '3G', '4G', '20 LE', 'مجانا'],
            isSpoken: false
        },
        {
            id: 'kazyon',
            category: 'offers',
            categoryLabel: 'الباقات والعروض',
            title: 'فلوسك رجعالك تاني (فري ماكس وكازيون)',
            badge: 'خصم حتى 100 جنيه في كازيون',
            scriptEn: 'فلوسك رجعالك مع فري ماكس وكازيون: خصم لحد 100 جنيه ابتداءً من فري ماكس 80 عبر تطبيق Max it أو #02#',
            arabicAction: 'عرض "فلوسك رجعالك تاني مع فري ماكس وكازيون":\n• خصم لحد 50 جنيه على: فري ماكس 80 وفري ماكس 115.\n• خصم لحد 100 جنيه على: فري ماكس 175 وفري ماكس 230 وفري ماكس 345.\n• طريقة الاستفادة: ادخل على تطبيق Max it أو اطلب كود #02#.',
            quickCode: '#02#',
            tags: ['Kazyon', 'كازيون', 'freemax', 'فري ماكس', 'فلوسك رجعالك', 'خصم', '#02#', 'Max it', '100LE', '50LE', 'كازيون ماركت'],
            isSpoken: false
        },
        {
            id: 'tahweesha',
            category: 'offers',
            categoryLabel: 'الباقات والعروض',
            title: 'تحويشة (برنامج مكافآت أورنج)',
            badge: 'برنامج مكافآت أورنج كاش',
            scriptEn: 'Tahweesha Orange Rewards: Earn points on renewals, recharge & Orange Cash, redeem for Minutes, Cashback & Megabytes via Max it app',
            arabicAction: 'برنامج مكافآت أورنج "تحويشة" (احصل على هدايا تحويشة):\n• طرق الحصول على نقاط تحويشة:\n  1. تجديد باقات فري ماكس (Free Max) وباقات GO.\n  2. شحن كارت الكبير فئة 30 أو أعلى.\n  3. فتح محفظة أورنج كاش جديدة.\n  4. تحويل وإيداع فلوس على محفظة أورنج كاش.\n• هدايا تحويشة المتاحة: (دقائق مكالمات - كاش باك على أورنج كاش - ميجابايتس إنترنت).\n• التحقق والاستبدال: يمكن للعميل المؤهل التحقق من الرصيد واستبدال عملات تحويشة حصرياً عبر تطبيق Max it.',
            tags: ['تحويشة', 'Tahweesha', 'مكافآت', 'نقاط', 'هدايا', 'كاش باك', 'دقائق', 'ميجابايتس', 'Max it', 'أورنج كاش', 'كارت الكبير', 'GO', 'Free Max'],
            isSpoken: false
        },
        {
            id: 'oc-offer',
            category: 'offers',
            categoryLabel: 'الباقات والعروض',
            title: 'OC - Offer (Orange Cash)',
            badge: 'عرض أورنج كاش',
            scriptEn: '10000 units for 3 days',
            arabicAction: 'عرض محفظة أورنج كاش: 10,000 وحدة مجانية صالحة لمدة 3 أيام.',
            tags: ['Orange Cash', 'OC', '10000', 'وحدات', '3 days'],
            isSpoken: false
        },
        {
            id: 'visa',
            category: 'operations',
            categoryLabel: 'العمليات والخدمات',
            title: 'Visa Payment',
            badge: 'الدفع الإلكتروني بالفيزا',
            scriptEn: 'لازم استخدم الـ visa مع أي عميل يطلب دفع visa + الـ visa في مكان متشاف للعميل',
            arabicAction: 'إلزامية قبول الدفع بالفيزا لأي عميل يطلب ذلك دون تردد + وضع ماكينة الدفع الإلكتروني (POS) في مكان مكشوف وواضح أمام العميل.',
            tags: ['Visa', 'فيزا', 'دفع', 'POS', 'ماكينة'],
            isSpoken: false
        },
        {
            id: 'cash-out',
            category: 'operations',
            categoryLabel: 'العمليات والخدمات',
            title: 'Cash Out (Orange Cash)',
            badge: 'سحب كاش من المحفظة',
            scriptEn: 'هسأل العميل على المبلغ المطلوب وأحاول أوفره بأي شكل',
            arabicAction: 'في عمليات السحب النقدي من محفظة أورنج كاش: سؤال العميل عن القيمة المطلوبة والعمل على توفير السيولة النقدية للعميل فوراً وتفادي رفض العملية.',
            tags: ['Cash out', 'سحب', 'أورنج كاش', 'سيولة'],
            isSpoken: false
        },
        {
            id: 'h4g-5g-offer',
            category: 'offers',
            categoryLabel: 'الباقات والعروض',
            title: 'H4G and 5G - Offer',
            badge: 'عروض الراوتر الهوائي 4G / 5G',
            scriptEn: 'New customers -50% from device price (cash starting 140) except 1000 GB bucket / Installment: 105 LE / 24 months for Eagle - Premier customers / 50% extra internet via Max it',
            arabicAction: 'خصم 50% للعملاء الجدد على سعر الراوتر كاش (يبدأ من 140 ج) ما عدا باقة 1000GB | قسط 105 جنيه لمدة 24 شهر لعملاء Premier و Eagle | إضافة 50% إنترنت زيادة مجاناً على باقات 140 فأعلى للجدد وللحاليين عند التجديد أو الترقية عبر تطبيق Max it.',
            tags: ['H4G', '5G', 'Home Wireless', 'هوائي', 'خصم 50%', '105 LE', 'Premier', 'Max it'],
            isSpoken: false
        },
        {
            id: 'dsl-offer',
            category: 'offers',
            categoryLabel: 'الباقات والعروض',
            title: 'DSL - Offer (عروض الراوتر)',
            badge: 'عروض الإنترنت المنزلي والراوتر',
            scriptEn: 'High end Router (DN8245V / H188A): New: 50% (855 LE) / Existing: 1710 LE (25% discount cancelled) / Installment: 57 LE / 50% extra internet for 3 months',
            arabicAction: 'عروض راوتر High-End (HUAWEI DN8245V أو ZTE H188A):\n• للعملاء الجدد: خصم 50% كاش بسعر 855 جنيه (أو قسط 57 ج/شهر).\n• للعملاء الحاليين: السعر أصبح 1710 جنيه كاش شامل الضريبة (تم إلغاء خصم 25% الذي كان 1282.5 ج / 1285 ج).\n• متاح نظام التقسيط: 57 جنيه شهرياً لمدة 30 شهر للجدد والحاليين.\n• عرض إضافي: 50% إنترنت زيادة مجاناً لمدة 3 شهور.',
            tags: ['DSL', 'راوتر', 'High end', '855 LE', '1710', '1710 LE', 'DN8245V', 'H188A', 'إلغاء خصم 25%', 'إنترنت ببلاش', '57 LE'],
            isSpoken: false
        },
        {
            id: 'data-offer-go',
            category: 'offers',
            categoryLabel: 'الباقات والعروض',
            title: 'Data - Offer (GO)',
            badge: 'عروض باقات Go من أورنج كاش',
            scriptEn: '30% وحدات زيادة للتجديد من أورنج كاش (Go & Freemax) / 20% ميجابايتس زيادة للتجديد من أورنج كاش (Go & OC)',
            arabicAction: '30% وحدات إضافية عند تجديد باقات Go و Freemax من خلال محفظة أورنج كاش | 20% ميجابايتس إضافية للتجديد من أورنج كاش لباقات Go.',
            tags: ['Data', 'Go', 'Freemax', 'أورنج كاش', '30%', '20%'],
            isSpoken: false
        },
        {
            id: 'wifi-calling-network',
            category: 'operations',
            categoryLabel: 'العمليات والخدمات',
            title: 'Wi-Fi Calling / Network Complaint',
            badge: 'شكاوى الشبكة ومكالمات الـ Wi-Fi',
            scriptEn: 'في حالة ضعف والشكوى من الشبكة استخدام كود #0123# للـ Wi-Fi calling + إنشاء SR 31001',
            arabicAction: 'عند شكوى العميل من ضعف التغطية: تفعيل خدمة مكالمات الواي فاي بالاتصال بكود #0123# (المحاسبة بنفس سعر الدقيقة العادية للخط وتعتمد على شبكة الواي فاي الأرضي) + فتح طلب SR 31001 المخصص لشكاوى الشبكات.',
            srCode: '31001',
            quickCode: '#0123#',
            tags: ['WiFi Calling', 'Network', 'شبكة', 'تغطية', '0123', '31001'],
            isSpoken: false
        },
        {
            id: 'cnam-feature',
            category: 'operations',
            categoryLabel: 'العمليات والخدمات',
            title: 'CNAM Feature (إظهار المتصل والرسائل)',
            badge: 'المكالمات والرسائل التسويقية',
            scriptEn: 'استلام العميل لرسائل تسويقية: إضافة الخدمة وعمل Unbar و SR 11309 / لو الخط مفيش عليه barring نعمل SR 11102',
            arabicAction: 'في حال استلام العميل رسائل أو مكالمات تسويقية: إضافة الخدمة وعمل Unbar وفتح SR 11309 | أما إذا كان الخط لا يوجد عليه أي Barring يتم فتح طلب SR 11102.',
            srCode: '11309',
            secondSrCode: '11102',
            tags: ['CNAM', 'Barring', 'Unbar', 'تسويق', '11309', '11102'],
            isSpoken: false
        },
        {
            id: 'e-shop',
            category: 'operations',
            categoryLabel: 'العمليات والخدمات',
            title: 'E Shop (مبيعات الأونلاين)',
            badge: 'مبيعات الأجهزة غير المتوفرة',
            scriptEn: 'Upsell devices from E Shop if you don’t have it - SR 1160',
            arabicAction: 'في حالة رغبة العميل في شراء جهاز أو إكسسوار غير متوفر في مخزون الفرع الحالي: عمل Upsell وبيعه للعميل عبر متجر E-Shop وتوصيله لمنزله بفتح SR 1160.',
            srCode: '1160',
            tags: ['E Shop', 'أجهزة', 'غير متوفر', 'مخزون', '1160'],
            isSpoken: false
        },
        {
            id: 'vas',
            category: 'operations',
            categoryLabel: 'العمليات والخدمات',
            title: 'VAS (الخدمات الترفيهية والإخبارية)',
            badge: 'إلغاء الاشتراكات والخدمات',
            scriptEn: 'الإلغاء عن طريق الـ Siebel واللي مش طالع يبقى عن طريق اللينكات زي Deleting Gameloft and TPAY from app link',
            arabicAction: 'إلغاء الخدمات المضافة (VAS) يتم أولاً عن طريق نظام Siebel، والخدمات التي لا تظهر على النظام يتم إلغاؤها من خلال روابط التطبيقات المباشرة مثل روابط حذف Gameloft و TPAY.',
            tags: ['VAS', 'خدمات ترفيهية', 'Siebel', 'Gameloft', 'TPAY', 'إلغاء'],
            isSpoken: false
        },
        {
            id: 'closing-script',
            category: 'scripts',
            categoryLabel: 'السكربتات والمحادثة',
            title: 'Closing Script',
            badge: 'سكربت إنهاء المعاملة',
            scriptEn: 'أقدر أساعد حضرتك بحاجة تانية؟',
            spokenText: 'أقدر أساعد حضرتك بحاجة تانية؟',
            arabicAction: 'قبل مغادرة العميل للمكتب، الالتزام بالسؤال الإلزامي للتأكد من تلبية كافة رغباته وإنهاء المعاملة بود واحترافية.',
            tags: ['Closing', 'ختام', 'أقدر أساعدك', 'مساعدة'],
            isSpoken: true
        },
        {
            id: 'csat-script',
            category: 'scripts',
            categoryLabel: 'السكربتات والمحادثة',
            title: 'CSAT Script (استبيان التقييم 400)',
            badge: 'سكربت تقييم رضا العميل',
            scriptEn: 'حيجي لحضرتك مكالمة من 400 ده تقييم ليا وللفرع لو قدرت أساعد حضرتك تدوس 5 - شرفت',
            spokenText: 'حيجي لحضرتك مكالمة من 400 ده تقييم ليا وللفرع لو قدرت أساعد حضرتك تدوس 5 - شرفت ونورتنا يا فندم.',
            arabicAction: 'التنويه الصريح والواضح للعميل عن مكالمة استبيان الرضا الواردة من رقم 400، ودعوته بلطف لاختيار التقييم الممتاز (رقم 5).',
            tags: ['CSAT', '400', 'تقييم', 'تدوس 5', 'شرفت'],
            isSpoken: true
        },
        {
            id: 'display',
            category: 'store',
            categoryLabel: 'الفرع والمظهر',
            title: 'Display (أجهزة العرض والمخزون)',
            badge: 'عرض الأجهزة والمواصفات',
            scriptEn: 'Display all the stock with correct specs',
            arabicAction: 'عرض كافة الأجهزة المتاحة بالمخزون في صالة العرض مع بطاقات الأسعار والمواصفات الفنية الصحيحة والمحدثة.',
            tags: ['Display', 'عرض', 'مواصفات', 'specs', 'أسعار'],
            isSpoken: false
        }
    ];

        window.initCapsuleTab = function initCapsuleTab() {
        console.log("Initializing Capsule Tab with Drop-List & Quick-Jump Features...");
        
        const searchInput = document.getElementById('capsuleSearchInput');
        const catSelect = document.getElementById('capsuleCategorySelect');
        const jumpSelect = document.getElementById('capsuleJumpSelect');

        let currentFilter = 'all';
        let searchQuery = '';

        // 1. Populate the Jump Dropdown Select with all 24 items
        if (jumpSelect) {
            jumpSelect.innerHTML = '<option value="">⚡ الانتقال المباشر لبند (01 - 24)...</option>';
            CAPSULE_DATA.forEach((item, index) => {
                const num = String(index + 1).padStart(2, '0');
                const opt = document.createElement('option');
                opt.value = item.id;
                opt.textContent = `${num}. ${item.title}`;
                jumpSelect.appendChild(opt);
            });

            jumpSelect.addEventListener('change', (e) => {
                const targetId = e.target.value;
                if (!targetId) return;

                // Reset filter to all to guarantee visibility
                currentFilter = 'all';
                searchQuery = '';
                if (catSelect) catSelect.value = 'all';
                if (searchInput) searchInput.value = '';

                renderCapsuleItems('all', '');

                setTimeout(() => {
                    const card = document.getElementById(`capsuleItem-${targetId}`);
                    if (card) {
                        card.classList.add('open');
                        card.classList.remove('collapsed');
                        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
                        card.classList.add('c-jump-highlight');
                        setTimeout(() => card.classList.remove('c-jump-highlight'), 2200);
                        if (window.safeRenderIcons) window.safeRenderIcons();
                    }
                }, 80);
            });
        }

        // 2. Category Dropdown Select
        if (catSelect) {
            catSelect.addEventListener('change', (e) => {
                if (window.triggerHaptic) window.triggerHaptic('light');
                currentFilter = e.target.value;
                renderCapsuleItems(currentFilter, searchQuery);
            });
        }

        // 3. Search Input Event
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                searchQuery = e.target.value.trim().toLowerCase();
                renderCapsuleItems(currentFilter, searchQuery);
            });
        }

        // Initial render
        renderCapsuleItems(currentFilter, searchQuery);
        if (window.safeRenderIcons) window.safeRenderIcons();
    };

    // Toggle Dropdown for a single card
    window.toggleCapsuleItem = function(id) {
        if (window.triggerHaptic) window.triggerHaptic('light');
        const card = document.getElementById(`capsuleItem-${id}`);
        if (card) {
            const isOpen = card.classList.contains('open');
            if (isOpen) {
                card.classList.remove('open');
                card.classList.add('collapsed');
            } else {
                card.classList.add('open');
                card.classList.remove('collapsed');
            }
            if (window.safeRenderIcons) window.safeRenderIcons();
        }
    };

    // Expand all items
    window.expandAllCapsuleItems = function() {
        if (window.triggerHaptic) window.triggerHaptic('medium');
        document.querySelectorAll('.capsule-item-card').forEach(card => {
            card.classList.add('open');
            card.classList.remove('collapsed');
        });
        if (window.safeRenderIcons) window.safeRenderIcons();
    };

    // Collapse all items
    window.collapseAllCapsuleItems = function() {
        if (window.triggerHaptic) window.triggerHaptic('light');
        document.querySelectorAll('.capsule-item-card').forEach(card => {
            card.classList.remove('open');
            card.classList.add('collapsed');
        });
        if (window.safeRenderIcons) window.safeRenderIcons();
    };

    function renderCapsuleItems(filter, query) {
        const grid = document.getElementById('capsuleItemsGrid');
        const countBadge = document.getElementById('capsuleItemCount');
        if (!grid) return;

        grid.innerHTML = '';

        let filtered = CAPSULE_DATA;

        // Apply Category Filter
        if (filter !== 'all') {
            filtered = filtered.filter(item => item.category === filter);
        }

        // Apply Search Query
        if (query) {
            filtered = filtered.filter(item => {
                const inTitle = item.title.toLowerCase().includes(query);
                const inEn = item.scriptEn.toLowerCase().includes(query);
                const inAr = item.arabicAction.toLowerCase().includes(query);
                const inSpoken = item.spokenText ? item.spokenText.toLowerCase().includes(query) : false;
                const inTags = item.tags.some(t => t.toLowerCase().includes(query));
                const inSr = item.srCode ? item.srCode.includes(query) : false;
                return inTitle || inEn || inAr || inSpoken || inTags || inSr;
            });
        }

        if (countBadge) {
            countBadge.textContent = `${filtered.length} بند`;
        }

        if (filtered.length === 0) {
            grid.innerHTML = `
                <div class="capsule-empty-state">
                    <i data-lucide="search-x"></i>
                    <h4>لم يتم العثور على بنود مطابقة</h4>
                    <p>جرب اختيار تصنيف آخر أو البحث بكلمة مثل: تحويشة, كازيون, DSL, Max it, 31001</p>
                </div>
            `;
            if (window.safeRenderIcons) window.safeRenderIcons();
            return;
        }

        // Render Collapsible Drop-List Items
        filtered.forEach((item, index) => {
            const card = document.createElement('div');
            const itemIndex = String(index + 1).padStart(2, '0');
            // If user is actively searching, open cards automatically to reveal matches; otherwise keep compact
            const isAutoOpen = query.length > 0;
            
            card.id = `capsuleItem-${item.id}`;
            card.className = `capsule-item-card cat-${item.category} ${isAutoOpen ? 'open' : 'collapsed'}`;
            card.style.animationDelay = `${index * 0.015}s`;

            let spokenHtml = '';
            if (item.isSpoken && item.spokenText) {
                spokenHtml = `
                    <div class="c-spoken-box">
                        <div class="c-spoken-label"><i data-lucide="mic"></i> نص العبارة المنطوقة مع العميل:</div>
                        <div class="c-spoken-quote">"${item.spokenText}"</div>
                    </div>
                `;
            }

            let srChipsHtml = '';
            if (item.srCode) {
                srChipsHtml += `
                    <span class="c-code-chip" onclick="window.copyText('${item.srCode}', 'رقم الـ SR')" title="انقر لنسخ رقم SR">
                        <i data-lucide="copy"></i> SR ${item.srCode}
                    </span>
                `;
            }
            if (item.secondSrCode) {
                srChipsHtml += `
                    <span class="c-code-chip" onclick="window.copyText('${item.secondSrCode}', 'رقم الـ SR الثاني')" title="انقر لنسخ رقم SR">
                        <i data-lucide="copy"></i> SR ${item.secondSrCode}
                    </span>
                `;
            }
            if (item.quickCode) {
                srChipsHtml += `
                    <span class="c-code-chip code-ussd" onclick="window.copyText('${item.quickCode}', 'كود الخدمة')" title="انقر لنسخ الكود">
                        <i data-lucide="hash"></i> ${item.quickCode}
                    </span>
                `;
            }

            card.innerHTML = `
                <div class="c-card-header-clickable" onclick="window.toggleCapsuleItem('${item.id}')" title="اضغط لفتح / إغلاق تفاصيل البند">
                    <div class="c-card-identity">
                        <span class="c-index-badge">${itemIndex}</span>
                        <div class="c-title-stack">
                            <h3 class="c-item-title">${item.title}</h3>
                            <div class="c-badge-subrow">
                                <span class="c-cat-badge">${item.categoryLabel}</span>
                                <span class="c-type-badge">${item.badge}</span>
                            </div>
                        </div>
                    </div>
                    <div class="c-header-actions">
                        <div class="c-card-codes" onclick="event.stopPropagation();">${srChipsHtml}</div>
                        <div class="c-chevron-btn">
                            <i data-lucide="chevron-down" class="c-chevron-icon"></i>
                        </div>
                    </div>
                </div>

                <div class="c-card-dropdown-body">
                    <div class="c-card-action">
                        <p>${item.arabicAction}</p>
                    </div>

                    ${spokenHtml}

                    <div class="c-card-footer">
                        <div class="c-original-en">
                            <i data-lucide="file-text"></i>
                            <span>${item.scriptEn}</span>
                        </div>
                    </div>
                </div>
            `;

            grid.appendChild(card);
        });

        if (window.safeRenderIcons) window.safeRenderIcons();
    }
})();
