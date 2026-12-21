/* Stories page: place filter chips */
  // Build place filter chips from the post list, inside the same #filters group
  (function () {
    var f = document.getElementById("filters");
    var seen = {};
    (window.QH_POSTS || []).forEach(function (p) { p.scope.forEach(function (s) { seen[s] = 1; }); });
    var html = '<span style="flex-basis:100%;height:0"></span><button class="chip" type="button" data-group="scope" data-value="all" aria-pressed="true">Everywhere</button>';
    Object.keys(seen).sort().forEach(function (s) {
      html += '<button class="chip" type="button" data-group="scope" data-value="' + s + '" aria-pressed="false">' + s + "</button>";
    });
    f.insertAdjacentHTML("beforeend", html);
    document.getElementById("filters-scope-wrap").remove();
  })();
