// Theme toggle + concept switcher shared by the exploration pages.
(function () {
    var root = document.documentElement;
    var saved = localStorage.getItem('explore-theme');
    if (saved) root.dataset.theme = saved;
    document.addEventListener('click', function (e) {
        if (e.target.closest('.tg')) {
            root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
            localStorage.setItem('explore-theme', root.dataset.theme);
        }
    });
    var here = location.pathname.split('/').pop() || 'index.html';
    var sw = document.createElement('div');
    sw.className = 'c-switch';
    sw.innerHTML = [['a-showcase.html', 'A · Showcase'], ['b-index.html', 'B · Index'], ['c-stage.html', 'C · Stage'], ['../', 'Current']]
        .map(function (p) { return '<a href="' + p[0] + '"' + (here === p[0] ? ' class="on"' : '') + '>' + p[1] + '</a>'; }).join('');
    document.body.appendChild(sw);
})();
