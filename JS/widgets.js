// ===================================================
// widgets.js - ويدجتس مشتركة لمنصة دمي دمك
// يحتوي على: زر الصوت (TTS) + الشات بوت المساعد
// يُحمَّل في جميع صفحات المنصة
// ===================================================


// ===== كريات الدم =====

(function () {
    // إنشاء وإضافة كريات الدم المتحركة إلى خلفية الصفحة
    const bgContainer = document.getElementById('bloodBg');
    if (!bgContainer) return;

    // البيانات الثابتة لكل كرية (حجمها وموضعها وسرعتها وتأخير ظهورها)
    const cellsData = [
        { size: 28, left: 7,  dur: 13, delay: 0   },
        { size: 42, left: 15, dur: 10, delay: 2   },
        { size: 22, left: 24, dur: 15, delay: 5   },
        { size: 50, left: 33, dur: 11, delay: 1   },
        { size: 35, left: 42, dur: 14, delay: 7   },
        { size: 25, left: 51, dur: 9,  delay: 3   },
        { size: 45, left: 60, dur: 12, delay: 8   },
        { size: 30, left: 68, dur: 16, delay: 4   },
        { size: 55, left: 76, dur: 10, delay: 6   },
        { size: 20, left: 84, dur: 13, delay: 1.5 },
        { size: 38, left: 91, dur: 11, delay: 9   },
        { size: 32, left: 11, dur: 14, delay: 0.5 },
        { size: 48, left: 47, dur: 12, delay: 3.5 },
        { size: 26, left: 72, dur: 15, delay: 6.5 },
        { size: 40, left: 28, dur: 10, delay: 2.5 }
    ];

    // حفظ وقت بداية التحريك ليكون الحركة متزامنة عبر الصفحات
    if (!sessionStorage.getItem('bgStart')) {
        sessionStorage.setItem('bgStart', Date.now());
    }

    const elapsed = (Date.now() - parseInt(sessionStorage.getItem('bgStart'))) / 1000;

    // إنشاء كل كرية وإضافتها إلى الحاوية
    cellsData.forEach(({ size, left, dur, delay }) => {
        const cell = document.createElement('div');
        cell.classList.add('cell');
        cell.style.width             = `${size}px`;
        cell.style.height            = `${size}px`;
        cell.style.left              = `${left}%`;
        cell.style.animationDuration = `${dur}s`;
        // احتساب موضع الكرية الحالي بناءً على الوقت المنقضي
        cell.style.animationDelay    = `${delay - elapsed}s`;
        bgContainer.appendChild(cell);
    });
})();


// ===== زر الفيديو التوضيحي =====

(function () {
    // إنشاء زر الفيديو فوق زر الصوت
    const videoBtn = document.createElement('div');
    videoBtn.id    = 'videoBtn';
    videoBtn.title = 'فيديو توضيحي عن كيفية استخدام المنصة';
    videoBtn.setAttribute('onclick', 'toggleVideoModal()');
    videoBtn.style.cssText = `
        position:fixed; bottom:155px; left:20px;
        width:55px; height:55px;
        background-color:var(--primary-red);
        border-radius:50%;
        box-shadow:0 4px 12px rgba(128,0,0,0.3);
        cursor:pointer; z-index:999;
        display:flex; justify-content:center; align-items:center;
        transition:background 0.2s ease;
    `;
    videoBtn.innerHTML = `
        <svg viewBox="0 0 24 24" style="width:26px;height:26px;fill:white;">
            <path d="M8 5v14l11-7z"/>
        </svg>
    `;
    document.body.appendChild(videoBtn);

    // إنشاء مودال الفيديو
    const modal = document.createElement('div');
    modal.id = 'videoModal';
    modal.style.cssText = `
        display:none; position:fixed; top:0; left:0;
        width:100%; height:100%;
        background:rgba(0,0,0,0.7);
        backdrop-filter:blur(4px);
        z-index:2000;
        justify-content:center; align-items:center;
    `;
    modal.innerHTML = `
        <div style="background:white; border-radius:14px; padding:20px;
                    width:90%; max-width:700px; position:relative;
                    text-align:right; direction:rtl;">
            <span onclick="toggleVideoModal()"
                  style="position:absolute; top:10px; left:15px;
                         font-size:26px; cursor:pointer; color:#bbb;
                         transition:color 0.2s;"
                  onmouseover="this.style.color='#800000'"
                  onmouseout="this.style.color='#bbb'">&times;</span>
            <h2 style="color:#800000; margin-bottom:14px;
                       font-family:'Cairo'; font-size:1.1rem;">
                دليل استخدام منصة دمي دمك
            </h2>
            <div id="videoContainer"
                 style="width:100%; aspect-ratio:16/9; background:#000;
                        border-radius:10px; overflow:hidden;
                        border: 3px solid #800000;
                        box-shadow: 0 4px 16px rgba(128,0,0,0.25);">
                <video
                    src="videos/دمي دمك.mp4"
                    controls
                    autoplay
                    muted
                    style="width:100%; height:100%; display:block; object-fit:fill;"
                    poster="">
                    متصفحك لا يدعم تشغيل الفيديو.
                </video>
            </div>
        </div>
    `;
    modal.addEventListener('click', e => { if (e.target === modal) toggleVideoModal(); });
    document.body.appendChild(modal);
})();

// فتح أو إغلاق مودال الفيديو - مع إيقاف الفيديو عند الإغلاق
function toggleVideoModal() {
    const modal = document.getElementById('videoModal');
    const isOpen = modal.style.display === 'flex';
    modal.style.display = isOpen ? 'none' : 'flex';
    if (isOpen) {
        const video = modal.querySelector('video');
        if (video) video.pause();
    }
}


// ===== زر الصوت =====

(function () {
    // إنشاء زر الصوت (TTS) وإضافته للصفحة
    const ttsBtn = document.createElement('div');
    ttsBtn.id    = 'ttsBtn';
    ttsBtn.title = 'تشغيل/إيقاف القراءة بالصوت';
    ttsBtn.setAttribute('onclick', 'toggleTTS()');
    ttsBtn.style.cssText = `
        position: fixed; bottom: 85px; left: 20px;
        width: 55px; height: 55px;
        background-color: var(--primary-red);
        border-radius: 50%;
        box-shadow: 0 4px 12px rgba(128,0,0,0.3);
        cursor: pointer; z-index: 999;
        display: flex; justify-content: center; align-items: center;
        transition: background 0.2s ease;
    `;
    ttsBtn.innerHTML = `
        <svg id="ttsIcon" viewBox="0 0 24 24" style="width:26px;height:26px;fill:white;">
            <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/>
        </svg>
    `;
    document.body.appendChild(ttsBtn);
})();


// ===== الشات بوت =====

(function () {
    // إنشاء زر فتح/إغلاق نافذة الشات
    const chatBtn = document.createElement('div');
    chatBtn.className = 'chat-widget-btn';
    chatBtn.title     = 'المساعد الذكي';
    chatBtn.setAttribute('onclick', 'toggleChatWindow()');
    chatBtn.innerHTML = `
        <svg viewBox="0 0 24 24">
            <path d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 9h12v2H6V9zm8 5H6v-2h8v2zm4-6H6V6h12v2z"/>
        </svg>
    `;
    document.body.appendChild(chatBtn);

    // إنشاء نافذة الشات الرئيسية
    const chatWindow = document.createElement('div');
    chatWindow.id        = 'chatBoxWindow';
    chatWindow.className = 'chat-box-window';
    chatWindow.innerHTML = `
        <div class="chat-header">
            <span>مساعد دمي دمك 🤖</span>
            <span style="cursor:pointer;font-size:20px;" onclick="toggleChatWindow()">&times;</span>
        </div>
        <div id="chatBody" class="chat-body">
            <div class="chat-msg bot">مرحباً بك في منصة دمي دمك! 👋
يمكنني مساعدتك في الإجابة على أي سؤال. جرب كتابة كلمات مثل: "شروط التبرع"، "بنوك الدم"، أو "كيف استخدم المنصة".</div>
        </div>
        <div class="chat-footer-input">
            <input type="text" id="chatUserInput" placeholder="اكتب سؤالك هنا..."
                onkeypress="if(event.key==='Enter') submitUserChat()">
            <button class="chat-send-btn" onclick="submitUserChat()">إرسال</button>
        </div>
    `;
    document.body.appendChild(chatWindow);
})();


// ===== دوال الشات =====

// فتح أو إغلاق نافذة الشات مع تغيير لون الزر
function toggleChatWindow() {
    const win = document.getElementById('chatBoxWindow');
    const btn = document.querySelector('.chat-widget-btn');
    const isOpen = win.style.display === 'flex';
    win.style.display = isOpen ? 'none' : 'flex';
    if (btn) btn.style.backgroundColor = isOpen ? 'var(--primary-red)' : '#3d0000';
}

// إرسال رسالة المستخدم وعرض رد البوت
function submitUserChat() {
    const inputEl  = document.getElementById('chatUserInput');
    const userText = inputEl.value.trim();
    if (!userText) return;

    appendChatMessage(userText, 'user');
    inputEl.value = '';
    setTimeout(() => appendChatMessage(generateSmartBotResponse(userText), 'bot'), 400);
}

// إضافة رسالة (من المستخدم أو البوت) إلى نافذة الشات
function appendChatMessage(text, sender) {
    const chatBody = document.getElementById('chatBody');
    const msgDiv   = document.createElement('div');
    msgDiv.className = `chat-msg ${sender}`;
    msgDiv.innerText = text;
    chatBody.appendChild(msgDiv);
    chatBody.scrollTop = chatBody.scrollHeight;
}

// توليد رد ذكي من البوت بناءً على نص المستخدم
function generateSmartBotResponse(input) {
    const text = input.toLowerCase().trim();

    if (/سلام|مرحبا|هلو|اهلين|هاي|صباح|مساء/.test(text))
        return `أهلاً وسهلاً! 😊 كيف يمكنني مساعدتك اليوم؟\nيمكنني الإجابة عن:\n• شروط التبرع\n• فصائل الدم\n• بنوك الدم والمستشفيات\n• كيفية استخدام المنصة`;

    if (/شروط|قوانين|متطلبات|يجوز|يسمح|مسموح/.test(text))
        return `📋 شروط التبرع بالدم في الأردن:\n1. العمر بين 18 – 65 عاماً\n2. الوزن 50 كغم أو أكثر\n3. مستوى الهيموغلوبين ضمن الطبيعي\n4. الخلو من الأمراض المعدية والمزمنة الشديدة\n5. الرجال: لا تبرع خلال آخر 3 أشهر\n6. النساء: لا تبرع خلال آخر 4 أشهر`;

    if (/فصيلة|فصائل|دم|زمرة|o\+|a\+|b\+|ab/.test(text))
        return `🩸 فصائل الدم المتاحة:\nA+ , A- , B+ , B- , O+ , O- , AB+ , AB-\n\n🔑 معلومة مهمة:\n• O- : معطي عام لجميع الفصائل\n• AB+ : مستقبل عام من جميع الفصائل\n• O+ : الأكثر شيوعاً`;

    if (/بنك|بنوك|مستشفى|مستشفيات|مركز|مراكز|أين|اتبرع|تبرع فين/.test(text))
        return `🏥 مواقع التبرع المعتمدة:\nجميع بنوك الدم والمستشفيات موجودة على الخريطة التفاعلية.\nاضغط على "متلقي" ثم اختر محافظتك لتظهر لك أقرب منشأة.`;

    if (/كيف|استخدم|اشتغل|طريقة|شرح|مساعدة|ساعدني/.test(text))
        return `💻 كيفية استخدام المنصة:\n\n👤 كمتبرع:\n1. اضغط "متبرع" من الرئيسية\n2. أنشئ حساباً برقمك الوطني\n3. أدخل فصيلة دمك ومحافظتك\n\n🔍 كمتلقي:\n1. اضغط "متلقي" من الرئيسية\n2. اختر الفصيلة والمحافظة\n3. ستظهر أرقام المتبرعين المتاحين`;

    if (/90|ثلاث|3 أشهر|متى|مرة ثانية|أتبرع|مدة/.test(text))
        return `⏳ مدة الانتظار بين التبرعات:\n• الرجال: 90 يوماً (3 أشهر)\n• النساء: 120 يوماً (4 أشهر)`;

    if (/مرض|أمراض|مزمن|قلب|كلى|سكر|ضغط|حامل|حمل|ممنوع/.test(text))
        return `🚫 حالات لا يُسمح فيها بالتبرع:\n• أمراض القلب والشرايين\n• الفشل الكلوي\n• الأمراض المعدية السارية\n• أثناء الحمل أو الرضاعة\n• بعد عمليات جراحية حديثة\n• وشم أو ثقب خلال آخر 6 أشهر`;

    if (/نصيحة|نصائح|قبل|استعداد|أستعد/.test(text))
        return `💡 نصائح قبل التبرع:\n• اشرب كمية كافية من الماء\n• تناول وجبة خفيفة قبل ساعة\n• نَم جيداً الليلة السابقة\n• ارتدِ ملابس ذات أكمام قصيرة\n• احضر هويتك الشخصية`;

    if (/حساب|سجل|تسجيل|دخول|كلمة مرور|رقم وطني/.test(text))
        return `🔐 للتسجيل كمتبرع:\n1. اضغط "متبرع" من الصفحة الرئيسية\n2. اضغط "حساب جديد"\n3. أدخل: الاسم الرباعي، الرقم الوطني (10 أرقام)، رقم الهاتف (07xxxxxxxx)، كلمة مرور (6 خانات+)`;

    if (/شكرا|يسلمو|يعطيك|ممتاز|رائع|كويس/.test(text))
        return `على الرحب والسعة دائماً ❤️\nتبرعك بالدم قد ينقذ حياة إنسان!`;

    return `عذراً، لم أفهم سؤالك بدقة. 🤖\n\nيمكنني مساعدتك في:\n• "شروط التبرع"\n• "فصائل الدم"\n• "بنوك الدم"\n• "كيف أستخدم المنصة"\n• "متى أتبرع مرة ثانية"\n• "نصائح قبل التبرع"`;
}


// ===== دوال الصوت (TTS) =====

// متغيرات حالة الصوت
let ttsEnabled = sessionStorage.getItem('ttsEnabled') === 'true';
let ttsAudio   = null;
let ttsTimer   = null;
let lastSpoken = '';

// تطبيق حالة الصوت المحفوظة عند تحميل الصفحة
window.addEventListener('load', () => {
    if (ttsEnabled) {
        const btn  = document.getElementById('ttsBtn');
        const icon = document.getElementById('ttsIcon');
        if (btn)  btn.style.backgroundColor = '#3d0000';
        if (icon) icon.innerHTML = '<path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>';
    }
});

// تفعيل أو إيقاف خاصية القراءة بالصوت
function toggleTTS() {
    ttsEnabled = !ttsEnabled;
    sessionStorage.setItem('ttsEnabled', ttsEnabled);

    const btn  = document.getElementById('ttsBtn');
    const icon = document.getElementById('ttsIcon');

    if (ttsEnabled) {
        btn.style.backgroundColor = '#3d0000';
        icon.innerHTML = '<path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>';
        speakText('تم تفعيل القراءة');
    } else {
        btn.style.backgroundColor = 'var(--primary-red)';
        icon.innerHTML = '<path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/>';
        stopSpeech();
    }
}

// إيقاف الصوت الحالي فوراً
function stopSpeech() {
    if (ttsAudio) {
        ttsAudio.pause();
        ttsAudio.src = '';
        ttsAudio = null;
    }
}

// تشغيل النص بعد تأخير قصير لتجنب التكرار السريع
function speakWithDelay(text) {
    clearTimeout(ttsTimer);
    ttsTimer = setTimeout(() => speakText(text), 600);
}

// قراءة النص المعطى صوتياً عبر Google TTS
function speakText(text) {
    if (!ttsEnabled || !text || text.trim().length < 2) return;

    const clean = text.trim().replace(/\s+/g, ' ');
    if (!/[\u0600-\u06FF\u0041-\u007Aa-z0-9+\-]/.test(clean)) return;

    stopSpeech();
    const url = `https://translate.google.com/translate_tts?ie=UTF-8&q=${encodeURIComponent(clean.substring(0, 150))}&tl=ar&client=tw-ob&ttsspeed=0.8`;
    ttsAudio = new Audio(url);
    ttsAudio.volume = 1;
    ttsAudio.play().catch(() => {});
}

// قراءة النص عند تمرير المؤشر فوق عناصر الصفحة
document.addEventListener('mouseover', function (e) {
    if (!ttsEnabled) return;

    const el = e.target;
    let text  = '';

    if (['P', 'H1', 'H2', 'H3', 'LABEL', 'BUTTON', 'SPAN', 'LI', 'TH', 'TD', 'A', 'OPTION', 'STRONG', 'B'].includes(el.tagName)) {
        text = el.innerText?.trim();
    } else if (el.tagName === 'DIV') {
        const raw = el.innerText?.trim();
        if (raw && raw.length <= 80) text = raw;
    } else if (el.tagName === 'SELECT') {
        text = el.options[el.selectedIndex]?.text?.trim();
    } else if (el.tagName === 'INPUT' && el.type !== 'radio' && el.type !== 'checkbox') {
        text = el.placeholder?.trim();
    } else if (el.tagName === 'INPUT' && el.type === 'radio') {
        text = el.closest('label')?.innerText?.trim();
    }

    if (!text || text === lastSpoken) return;
    lastSpoken = text;
    speakWithDelay(text);
});

// قراءة محتوى نوافذ الخريطة عند النقر عليها
document.addEventListener('click', function (e) {
    if (!ttsEnabled) return;

    setTimeout(() => {
        const popup = document.querySelector('.leaflet-popup-content strong');
        if (popup && popup.innerText?.trim() !== lastSpoken) {
            lastSpoken = popup.innerText?.trim();
            speakWithDelay(lastSpoken);
        }
    }, 400);
});
