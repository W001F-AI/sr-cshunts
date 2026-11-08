/**
 * ORANGE ENCYCLOPEDIA - CAPSULE MODULE (2026 OFFICIAL SHEET)
 * Comprehensive Field Guidelines, Official Scripts & Service Offers
 */

(function() {
    'use strict';

    // 24 Official Items transcribed from the Orange Capsule Sheet + Latest Updates
    const CAPSULE_DATA = [
        {
            id: 'qmatic-facade',
            category: 'store',
            categoryLabel: 'الفرع والمظهر',
            title: 'Qmatic & Facade',
            badge: 'واجهة وصالة الفرع',
            scriptEn: 'adjusted date & time & screen + اليافطة منورة',
            arabicAction: 'التأكد من إضاءة يافطة الفرع بالكامل + ضبط التاريخ والوقت والشاشات ونظام الـ Qmatic.',
            tags: ['Qmatic', 'Facade', 'شاشة', 'اليافطة', 'وقت', 'تاريخ'],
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
            scriptEn: 'Mandatory Scripts for upselling ( / MNP/DSL/OC/ Max it) + صباح /مساء الخير - أقدر أساعد حضرتك أزاي',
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
            scriptEn: 'NEW Free Max chit chat is available in all station + بشرح منها كل حاجه للعميل',
            arabicAction: 'نصوص محادثة فري ماكس الجديدة متاحة في كل محطة خدمة (Station) + شرح كل مميزات الباقة للعميل بالتفصيل.',
            tags: ['Free Max', 'فري ماكس', 'chitchat', 'شرح'],
            isSpoken: false
        },
        {
            id: 'postpaid-premier',
            category: 'scripts',
            categoryLabel: 'السكربتات والمحادثة',
            title: 'Postpaid - Premier new features',
            badge: 'مميزات وعروض بريمير الجديدة',
            scriptEn: 'New Postpaid chitchat and offers on every station بشرح منها كل حاجه للعميل - Wtour - youtube premium - Egypt Air',
            arabicAction: 'نصوص محادثة الفاتورة وعروض Premier الجديدة متوفرة في كل محطة خدمة (Station) لشرح كافة المميزات للعميل بالتفصيل، بما فيها: اشتراك YouTube Premium، شراكة Egypt Air، ومزايا Wtour للسفر والسياحة.',
            tags: ['Postpaid', 'Premier', 'Wtour', 'YouTube Premium', 'Egypt Air', 'فاتورة', 'عروض', 'محادثة', 'بريمير'],
            isSpoken: false
        },
        {
            id: 'super-max-290',
            category: 'offers',
            categoryLabel: 'الباقات والعروض',
            title: 'Super Max 290',
            badge: 'تعريفة فواتير سوبر ماكس 290',
            scriptEn: 'New Postpaid tariff - 14500 units (calls and net)',
            arabicAction: 'تعريفة الفواتير الشهرية الجديدة Super Max 290: تمنح العميل 14,500 وحدة شهرياً صالحة للاستخدام في المكالمات والإنترنت.',
            tags: ['Super Max', '290', 'Super Max 290', '14500', 'وحدات', 'Postpaid', 'سوبر ماكس'],
            isSpoken: false
        },
        {
            id: 'max-it',
            category: 'scripts',
            categoryLabel: 'السكربتات والمحادثة',
            title: 'Max IT (تطبيق أورنج الجديد)',
            badge: 'رابط التطبيق وطلب SR 60619',
            scriptEn: 'نزل الـ app - حيجيللعميل link الـ - SR 60619',
            spokenText: 'ممكن أنزل لحضرتك تطبيق Max it الجديد لإدارة خطك واستبدال مكافآت تحويشة وهيوصل لحضرتك رابط التحميل في رسالة فوراً',
            arabicAction: 'مساعدة العميل في تنزيل تطبيق Max IT الجديد؛ يتم إرسال رابط تنزيل التطبيق مباشرة لهاتفه عن طريق فتح طلب SR 60619.',
            srCode: '60619',
            tags: ['Max it', 'Max IT', '60619', 'SR 60619', 'تطبيق', 'app link', 'ماكس ات'],
            isSpoken: true
        },
        {
            id: 'kazyon',
            category: 'offers',
            categoryLabel: 'الباقات والعروض',
            title: 'Kazyon - فلوسك رجعالك (فري ماكس وكازيون)',
            badge: 'قسيمة شراء من 50 إلى 150 جنيه',
            scriptEn: 'بداية من freemax 80 - قسيمة شراء عن طريق Max it بداية من 50 LE الى 150 LE . و عن طريق الأكواد خصم (#02#)',
            arabicAction: 'عرض فلوسك رجعالك تاني مع فري ماكس وكازيون:\n• قسيمة شراء عبر تطبيق Max it تبدأ من 50 جنيه وتصل إلى 150 جنيه ابتداءً من فري ماكس 80.\n• خصم كازيون عبر الأكواد بالاتصال بكود #02#:\n  - لحد 50 جنيه على: فري ماكس 80 وفري ماكس 115.\n  - لحد 100 جنيه على: فري ماكس 175 وفري ماكس 230 وفري ماكس 345.',
            quickCode: '#02#',
            tags: ['Kazyon', 'كازيون', 'freemax', 'فري ماكس', 'فلوسك رجعالك', 'خصم', '#02#', 'Max it', '150 LE', '50 LE', '100 LE'],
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
            title: 'OC - Offer (عروض أورنج كاش)',
            badge: 'عرض 5000 وحدة مجانية',
            scriptEn: '5000 units for 3 days',
            arabicAction: 'عرض محفظة أورنج كاش (Orange Cash): يمنح العميل 5,000 وحدة مجانية صالحة للاستخدام لمدة 3 أيام.',
            tags: ['Orange Cash', 'OC', '5000', 'وحدات', '3 days', 'أورنج كاش'],
            isSpoken: false
        },
        {
            id: 'h4g-5g-offer',
            category: 'offers',
            categoryLabel: 'الباقات والعروض',
            title: 'H4G & 5G - Offer (عروض الراوتر الهوائي)',
            badge: 'خصم 50% وقسط 105 ج وإنترنت مجاني',
            scriptEn: 'New: -50% device cash (starting 140) except 1000 GB / Installment: 105 LE / 24 months for Premier & Ogold / 50% free extra internet via Max it',
            arabicAction: 'عروض الراوتر الهوائي 4G و 5G (Home Wireless):\n• العملاء الجدد: خصم 50% على سعر الراوتر كاش (يبدأ من باقة 140) ما عدا باقة 1000 GB.\n• نظام التقسيط: 105 جنيه شهرياً لمدة 24 شهر لعملاء Premier وعملاء Ogold.\n• إنترنت مجاني 50% إضافي: على باقات 140 فأعلى للعملاء الجدد، وللعملاء الحاليين عند التجديد أو الترقية حصرياً عبر تطبيق Max it.',
            tags: ['H4G', '5G', 'Home Wireless', 'هوائي', 'خصم 50%', '105 LE', 'Premier', 'Ogold', 'Max it', 'إنترنت ببلاش 50%'],
            isSpoken: false
        },
        {
            id: 'dsl-offer',
            category: 'offers',
            categoryLabel: 'الباقات والعروض',
            title: 'DSL - Offer (عروض الراوتر المنزلي)',
            badge: 'عروض الراوتر 1710 ج وقسط 57 ج',
            scriptEn: 'High end Router: New customer: 50% (855 LE) / Exist customer: 1710 LE / 50% extra internet for 3 months / Installment: 57 LE for existing & new',
            arabicAction: 'عروض راوتر High-End (HUAWEI DN8245V أو ZTE H188A):\n• للعملاء الجدد: خصم 50% كاش بسعر 855 جنيه.\n• للعملاء الحاليين: السعر أصبح 1710 جنيه كاش (سعر الراوتر المحدث).\n• متاح نظام التقسيط: 57 جنيه شهرياً للعملاء الحاليين والجدد.\n• عرض إضافي: 50% إنترنت زيادة مجاناً لمدة 3 شهور.',
            tags: ['DSL', 'راوتر', 'High end', '855 LE', '1710', '1710 LE', 'DN8245V', 'H188A', 'إنترنت ببلاش', '57 LE'],
            isSpoken: false
        },
        {
            id: 'data-offer-go',
            category: 'offers',
            categoryLabel: 'الباقات والعروض',
            title: 'Data - Offer (عروض باقات GO من أورنج كاش)',
            badge: '100% وحدات زيادة أو 70% ميجابايتس',
            scriptEn: 'تجديد GO: 100% وحدات زيادة للتجديد من أورنج كاش (Go & Freemax) / 70% ميجابايتس زيادة للتجديد من أورنج كاش (Go & OC)',
            arabicAction: 'عروض باقات الإنترنت GO عند التجديد عبر محفظة أورنج كاش:\n• 100% وحدات زيادة مجانية عند التجديد من أورنج كاش لباقات Go و Freemax.\n• 70% ميجابايتس زيادة مجانية عند التجديد من أورنج كاش لباقات Go و OC.',
            tags: ['Data', 'GO', 'Freemax', 'OC', 'أورنج كاش', '100%', '70%', 'وحدات زيادة', 'ميجابايتس'],
            isSpoken: false
        },
        {
            id: 'cash-out',
            category: 'operations',
            categoryLabel: 'العمليات والخدمات',
            title: 'Cash Out (سحب كاش من المحفظة)',
            badge: 'توفير السيولة النقدية للسحب',
            scriptEn: 'هسأل العميل على المبلغ المطلوب وأحاول أوفره بأي شكل: فلوس الإيداعات - أساعد العميل عن طريق الـ ATM - أوجه العميل لأقرب فرع بعد التأكد من وجود المبلغ فيه',
            arabicAction: 'عند طلب العميل سحب نقدي من أورنج كاش: سؤال العميل عن المبلغ المطلوب ومحاولة توفيره فوراً وتجنب رفض العملية باتباع الخطوات التالية:\n1. استخدام مبالغ الإيداعات النقدية المتوفرة بالفرع.\n2. مساعدة العميل على السحب عبر ماكينة الصراف الآلي (ATM).\n3. توجيه العميل لأقرب فرع أورنج مع ضرورة التأكد مسبقاً من توافر المبلغ المطلوب فيه.',
            tags: ['Cash out', 'سحب', 'أورنج كاش', 'سيولة', 'ATM', 'إيداعات', 'أقرب فرع'],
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
            id: 'esim',
            category: 'operations',
            categoryLabel: 'العمليات والخدمات',
            title: 'ESIM',
            badge: 'الشريحة الإلكترونية',
            scriptEn: 'دايماً موجودة حتى لو الـ stock zero - حقول للعميل ممكن أساعدك نعملها عن طريق Max it',
            spokenText: 'ممكن أساعدك نعملها عن طريق تطبيق Max it بكل سهولة',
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
            id: 'wifi-calling-network',
            category: 'operations',
            categoryLabel: 'العمليات والخدمات',
            title: 'Wi-Fi Calling / Network Complaint',
            badge: 'شكاوى الشبكة ومكالمات الـ Wi-Fi',
            scriptEn: 'في حالة ضعف والشكوى من الشبكة استخدام كود #0123# للـ Wi-Fi calling + إنشاء SR 31001 خاصة بشكاوى الشبكات',
            arabicAction: 'عند شكوى العميل من ضعف التغطية: تفعيل خدمة مكالمات الواي فاي بالاتصال بكود #0123# (المحاسبة بنفس سعر الدقيقة العادية للخط وتعتمد على شبكة الواي فاي الأرضي) + فتح طلب SR 31001 المخصص لشكاوى الشبكات.',
            srCode: '31001',
            quickCode: '#0123#',
            tags: ['WiFi Calling', 'Network', 'شبكة', 'تغطية', '0123', '31001', '#0123#'],
            isSpoken: false
        },
        {
            id: 'cnam-feature',
            category: 'operations',
            categoryLabel: 'العمليات والخدمات',
            title: 'CNAM Feature (إظهار المتصل والرسائل)',
            badge: 'المكالمات والرسائل التسويقية',
            scriptEn: 'في حالة استلام العميل لرسالة المكالمات التسويقية: إضافة الخدمة وعمل Unbar و SR 11309 / لو الخط مفيش عليه barring هنعمل SR 11102',
            arabicAction: 'في حال استلام العميل رسائل أو مكالمات تسويقية: إضافة الخدمة وعمل Unbar وفتح SR 11309 | أما إذا كان الخط لا يوجد عليه أي Barring يتم فتح طلب SR 11102.',
            srCode: '11309',
            secondSrCode: '11102',
            tags: ['CNAM', 'Barring', 'Unbar', 'تسويق', '11309', '11102'],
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
            id: 'closing-script',
            category: 'scripts',
            categoryLabel: 'السكربتات والمحادثة',
            title: 'Closing Script',
            badge: 'سكربت إنهاء المعاملة',
            scriptEn: 'أقدر أساعد حضرتك بحاجة تانية',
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
            scriptEn: 'حيجي لحضرتك مكالمة من 400 ده تقييم ليا و للفرع لو قدرت أساعد حضرتك تدوس 5 - شرفت',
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
                        <p>${item.arabicAction.replace(/\n/g, '<br>')}</p>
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
