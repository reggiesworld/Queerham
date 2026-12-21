/* Support page: fills in price and Stripe links from support.js */
  (function () {
    var c = window.QH_SUPPORT || {};
    document.querySelectorAll('[data-support="price"]').forEach(function (e) { e.textContent = c.price || "$3"; });
    document.querySelectorAll('[data-support="period"]').forEach(function (e) { e.textContent = c.period || "month"; });
    document.querySelectorAll('[data-support="descriptor"]').forEach(function (e) { e.textContent = c.descriptor || "QH MEDIA"; });
    var join = document.querySelector('[data-support="join"]');
    if (c.paymentLink) join.href = c.paymentLink;
    else { join.setAttribute("aria-disabled", "true"); join.removeAttribute("href"); join.innerHTML = "Memberships open soon"; }
    if (c.manageLink) {
      document.querySelector('[data-support="manage"]').href = c.manageLink;
      document.querySelector('[data-support="manage-wrap"]').style.display = "";
      document.querySelector('[data-support="manage-faq"]').innerHTML = ', or from <a href="' + c.manageLink + '" target="_blank" rel="noopener">this page</a>';
    }
  })();
