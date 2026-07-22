(function() {
  'use strict';

  var searchData = [];

  function initSearch() {
    var searchInput = document.getElementById('site-search');
    var searchResults = document.getElementById('search-results');

    if (!searchInput) return;

    loadSearchData();

    searchInput.addEventListener('input', function() {
      var query = this.value.trim();
      if (query.length > 1) {
        performSearch(query);
      } else if (searchResults) {
        searchResults.innerHTML = '';
      }
    });

    searchInput.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') {
        this.value = '';
        if (searchResults) searchResults.innerHTML = '';
      }
    });
  }

  function loadSearchData() {
    var pages = [
      { title: 'الرئيسية', url: 'index.html', desc: 'الصفحة الرئيسية لشركة مصر الخليج للمصاعد' },
      { title: 'من نحن', url: 'about.html', desc: 'تاريخ الشركة ورؤيتها ورسالتها' },
      { title: 'خدماتنا', url: 'services.html', desc: 'جميع خدماتنا المتخصصة' },
      { title: 'تركيب المصاعد', url: 'service-installation.html', desc: 'خدمة تركيب المصاعد الاحترافية' },
      { title: 'صيانة المصاعد', url: 'service-maintenance.html', desc: 'خدمات الصيانة الدورية' },
      { title: 'تحديث المصاعد', url: 'service-modernization.html', desc: 'تحديث وتطوير المصاعد القديمة' },
      { title: 'عقود الصيانة', url: 'maintenance-contracts.html', desc: 'باقات عقود الصيانة' },
      { title: 'منتجاتنا', url: 'products.html', desc: 'جميع المنتجات' },
      { title: 'مصاعد ركاب', url: 'product-passenger-elevator.html', desc: 'مصاعد الركاب الفاخرة' },
      { title: 'مصاعد بانوراما', url: 'product-panorama-elevator.html', desc: 'المصاعد الزجاجية البانورامية' },
      { title: 'مصاعد مستشفيات', url: 'product-hospital-elevator.html', desc: 'مصاعد المستشفيات والطبية' },
      { title: 'مصاعد فلل', url: 'product-villa-elevator.html', desc: 'مصاعد الفلل والمنازل الخاصة' },
      { title: 'مصاعد بضائع', url: 'product-freight-elevator.html', desc: 'مصاعد البضائع والحمولة' },
      { title: 'سلالم كهربائية', url: 'product-escalator.html', desc: 'السلالم الكهربائية المتحركة' },
      { title: 'مشاريعنا', url: 'projects.html', desc: 'معرض المشاريع المنجزة' },
      { title: 'الشهادات', url: 'certificates.html', desc: 'شهادات الجودة والاعتماد' },
      { title: 'الكتالوجات', url: 'catalogs.html', desc: 'تحميل الكتالوجات' },
      { title: 'الوظائف', url: 'careers.html', desc: 'الوظائف المتاحة' },
      { title: 'المدونة', url: 'blog.html', desc: 'مقالات وأخبار' },
      { title: 'الأسئلة الشائعة', url: 'faq.html', desc: 'الأسئلة المتكررة' },
      { title: 'عرض سعر', url: 'quote.html', desc: 'طلب عرض سعر مجاني' },
      { title: 'تواصل معنا', url: 'contact.html', desc: 'معلومات التواصل والموقع' },
      { title: 'سياسة الخصوصية', url: 'privacy-policy.html', desc: 'سياسة الخصوصية' },
      { title: 'الشروط والأحكام', url: 'terms.html', desc: 'الشروط والأحكام' }
    ];
    searchData = pages;
  }

  function performSearch(query) {
    var searchResults = document.getElementById('search-results');
    if (!searchResults) return;

    var results = searchData.filter(function(page) {
      return page.title.toLowerCase().indexOf(query) !== -1 || 
             page.desc.toLowerCase().indexOf(query) !== -1;
    });

    var html = '';
    results.forEach(function(result) {
      html += '<a href="' + result.url + '" class="search-result-item">' +
        '<div class="search-result-title">' + result.title + '</div>' +
        '<div class="search-result-desc">' + result.desc + '</div>' +
      '</a>';
    });

    if (results.length === 0) {
      html = '<div class="search-no-results">لا توجد نتائج</div>';
    }

    searchResults.innerHTML = html;
    searchResults.classList.add('show');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSearch);
  } else {
    initSearch();
  }
})();
