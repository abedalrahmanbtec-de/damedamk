// main.js
// ملف مكمل لدوال الصفحة الرئيسية (موقع دمي دمك (1).html)
// الغرض: منع أخطاء "JS/main.js not found" وإكمال الدوال المفقودة.

(function () {
  'use strict';

  // أدوات مساعدة
  function $id(id) {
    return document.getElementById(id);
  }

  // تبديل صفحات الرئيسية/البحث/النتائج
  window.showRecipientPage = function () {
    const recipientPage = $id('recipientPage');
    if (recipientPage) {
      recipientPage.classList.remove('hidden');
    }

    const resultsPage = $id('resultsPage');
    if (resultsPage) {
      resultsPage.classList.add('hidden');
    }

    const mainInterface = $id('mainInterface');
    if (mainInterface) {
      mainInterface.classList.add('hidden');
    }

    // لتفادي مشاكل حجم الخريطة لو كانت مستخدمة لاحقاً
    setTimeout(() => {
      // إذا كانت هناك خريطة Leaflet داخل recipientPage
      if (window.recMap && typeof window.recMap.invalidateSize === 'function') {
        window.recMap.invalidateSize();
      }
      // أو أي عنصر آخر
    }, 150);
  };

  window.goBackMain = function () {
    const mainInterface = $id('mainInterface');
    if (mainInterface) {
      mainInterface.classList.remove('hidden');
    }

    const recipientPage = $id('recipientPage');
    if (recipientPage) {
      recipientPage.classList.add('hidden');
    }

    const resultsPage = $id('resultsPage');
    if (resultsPage) {
      resultsPage.classList.add('hidden');
    }

    setTimeout(() => {
      if (window.recMap && typeof window.recMap.invalidateSize === 'function') {
        window.recMap.invalidateSize();
      }
    }, 150);
  };

  window.backToSearch = function () {
    const resultsPage = $id('resultsPage');
    if (resultsPage) {
      resultsPage.classList.add('hidden');
    }

    const recipientPage = $id('recipientPage');
    if (recipientPage) {
      recipientPage.classList.remove('hidden');
    }

    setTimeout(() => {
      if (window.recMap && typeof window.recMap.invalidateSize === 'function') {
        window.recMap.invalidateSize();
      }
    }, 150);
  };

  // عند تغيير المحافظة: هذه الدوال موجودة عادة داخل recipient.html
  // في الصفحة الرئيسية قد يتم الاعتماد فقط على اختيار المحافظة/تفعيل الفلترة.
  // لذلك نتركها كحل آمن: تمرير القيمة فقط ثم تشغيل البحث إن وجد.
  window.handleRecipientGovChange = function () {
    // تشغيل البحث الفوري إن كانت الدالة موجودة داخل الصفحة
    try {
      if (typeof window.triggerInstantSearch === 'function') {
        window.triggerInstantSearch();
      }
    } catch (_) {}
  };

  // إغلاق نافذة المعلومات (إن كانت openInfoModal تستخدمها)
  window.closeInfoModal = function () {
    const infoModal = $id('infoModal');
    if (infoModal) {
      infoModal.style.display = 'none';
    }
  };

  // تكوين بسيط للأحداث لو كانت الأزرار تستدعي دوال بدون onClick
  // (لا نضيف شيء إذا كانت موجودة داخل HTML بالفعل)
})();

