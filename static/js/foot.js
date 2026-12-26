// 页脚：版权信息 + 本站运行时间
// 说明：原实现用 window.setTimeout("show_date_time()", 1000) 字符串求值，
// 依赖全局变量和全局 id 查找，且每秒重写整块 innerHTML；这里改为
// 定时器 + 闭包局部变量，只更新秒数文本，行为与页面观感保持一致。
(function () {
    'use strict';

    var SITE_BIRTHDAY = new Date(2019, 0, 1, 0, 0, 0); // 站点建立时间
    var COPYRIGHT = 'Copyright © 2019-2029 ' +
        '<i class="fa-fw fas fa-heartbeat card-announcement-animation cc_pointer"></i> By Gilmty';

    function renderElapsed(el) {
        var diff = Date.now() - SITE_BIRTHDAY.getTime();
        if (diff < 0) diff = 0;

        var totalSeconds = Math.floor(diff / 1000);
        var days = Math.floor(totalSeconds / 86400);
        var hours = Math.floor((totalSeconds % 86400) / 3600);
        var minutes = Math.floor((totalSeconds % 3600) / 60);
        var seconds = totalSeconds % 60;

        el.innerHTML = '<font style=color:#afb4db>' + days + '</font> 天 ' +
            '<font style=color:#f391a9>' + hours + '</font> 时 ' +
            '<font style=color:#fdb933>' + minutes + '</font> 分 ' +
            '<font style=color:#a3cf62>' + seconds + '</font> 秒';
    }

    function init() {
        var copyright = document.querySelector('.copyright');
        if (copyright) copyright.innerHTML = COPYRIGHT;

        var frameworkInfo = document.querySelector('.framework-info');
        if (!frameworkInfo) return;

        frameworkInfo.innerHTML = '本站已运行 <span class="site-runtime"></span>';
        var runtime = frameworkInfo.querySelector('.site-runtime');
        if (!runtime) return;

        renderElapsed(runtime);
        window.setInterval(function () {
            renderElapsed(runtime);
        }, 1000);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
