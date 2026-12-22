/* =====================================================================
   ROOPI NATURAL FARMS - FARM VISIT BOOKING POP-UP
   Works on every page. Any button with the attribute  data-open-booking
   opens this pop-up.

   How it works (no server, no database):
     1. The visitor fills in the form.
     2. The page checks the required fields.
     3. A summary is shown so the visitor can review it.
     4. "Send via WhatsApp" opens WhatsApp with a prefilled message.
     5. The farm owner replies on WhatsApp to approve or suggest another time.

   The request is NOT a confirmed booking. Time slots, visit purposes and
   the WhatsApp number come from assets/js/config.js.
   ===================================================================== */
(function () {
  'use strict';
  var R = window.Roopi;
  if (!R) return;
  var C = R.config, esc = R.esc, $ = R.$;
  var modal = null, data = null;

  function todayString() {
    var d = new Date();
    var m = String(d.getMonth() + 1).padStart(2, '0'), day = String(d.getDate()).padStart(2, '0');
    return d.getFullYear() + '-' + m + '-' + day;
  }
  function niceDate(iso) {
    var p = iso.split('-');
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    return d.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  }
  function options(list) {
    return list.map(function (x) { return '<option value="' + esc(x) + '">' + esc(x) + '</option>'; }).join('');
  }

  // Shown instead of the form while no WhatsApp number is set in config.js.
  function buildOff() {
    var tel = C.phone ? 'tel:' + C.phone.replace(/[^\d+]/g, '') : '';
    modal = document.createElement('div');
    modal.className = 'modal';
    modal.id = 'bookingModal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'bkTitle');
    modal._off = true;
    modal.innerHTML =
      '<div class="modal-card small">' +
        '<button class="modal-x" type="button" data-close aria-label="Close booking window">&times;</button>' +
        '<p class="eyebrow">Farm Visits</p>' +
        '<h2 id="bkTitle">Experience Roopi Natural Farms</h2>' +
        '<p class="modal-lead">Step closer to nature. Explore our fields, discover traditional farming practices, and experience the beauty of farm-fresh living.</p>' +
        '<p class="notice"><strong>Online visit requests will open soon.</strong> Farm visits are by prior request and subject to approval and availability.' +
          (tel ? ' To ask about a visit now, please call us.' : ' Please check back soon.') + '</p>' +
        '<div class="modal-actions">' +
          (tel ? '<a class="btn btn-green" data-autofocus href="' + esc(tel) + '">Call ' + esc(C.phone) + '</a>' : '') +
          '<button type="button" class="btn btn-ghost" data-close>Close</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(modal);
    R.wireModal(modal);
  }

  function build() {
    if (!R.hasWhatsApp()) { buildOff(); return; }
    modal = document.createElement('div');
    modal.className = 'modal';
    modal.id = 'bookingModal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'bkTitle');
    modal.innerHTML =
      '<div class="modal-card">' +
        '<button class="modal-x" type="button" data-close aria-label="Close booking window">&times;</button>' +

        /* ---- Step 1: the form ---- */
        '<div id="bkStepForm">' +
          '<p class="eyebrow">Farm Visit Request</p>' +
          '<h2 id="bkTitle">Experience Roopi Natural Farms</h2>' +
          '<p class="modal-lead">Step closer to nature. Explore our fields, discover traditional farming practices, and experience the beauty of farm-fresh living.</p>' +
          '<form id="bkForm" novalidate>' +
            '<fieldset><legend>Visitor Information</legend>' +
              '<div class="field"><label for="bk-name">Full Name <span class="req" aria-hidden="true">*</span></label>' +
                '<input id="bk-name" name="name" type="text" autocomplete="name" required data-autofocus>' +
                '<p class="err">Please enter your full name.</p></div>' +
              '<div class="row2">' +
                '<div class="field"><label for="bk-mobile">Mobile Number <span class="req" aria-hidden="true">*</span></label>' +
                  '<input id="bk-mobile" name="mobile" type="tel" inputmode="tel" autocomplete="tel" required>' +
                  '<p class="err">Please enter a valid mobile number (8 to 15 digits).</p></div>' +
                '<div class="field"><label for="bk-email">Email Address <span class="opt">(optional)</span></label>' +
                  '<input id="bk-email" name="email" type="email" autocomplete="email">' +
                  '<p class="err">Please enter a valid email address, or leave it empty.</p></div>' +
              '</div>' +
            '</fieldset>' +
            '<fieldset><legend>Visit Information</legend>' +
              '<div class="row2">' +
                '<div class="field"><label for="bk-date">Preferred Visit Date <span class="req" aria-hidden="true">*</span></label>' +
                  '<input id="bk-date" name="date" type="date" required>' +
                  '<p class="err" id="bk-date-err">Please choose a date from today onwards.</p></div>' +
                '<div class="field"><label for="bk-slot">Preferred Time Slot <span class="req" aria-hidden="true">*</span></label>' +
                  '<select id="bk-slot" name="slot" required><option value="">Select a time slot</option>' + options(C.visitTimeSlots || []) + '</select>' +
                  '<p class="err">Please choose a time slot.</p></div>' +
              '</div>' +
              '<p class="hint">Time slots are tentative. We will confirm a suitable time with you.</p>' +
              '<div class="row2">' +
                '<div class="field"><label for="bk-visitors">Number of Visitors <span class="req" aria-hidden="true">*</span></label>' +
                  '<input id="bk-visitors" name="visitors" type="number" min="1" max="' + (C.maxVisitors || 30) + '" step="1" inputmode="numeric" value="1" required>' +
                  '<p class="err">Please enter a number from 1 to ' + (C.maxVisitors || 30) + '.</p></div>' +
                '<div class="field"><label for="bk-purpose">Purpose of Visit</label>' +
                  '<select id="bk-purpose" name="purpose">' + options(C.visitPurposes || []) + '</select></div>' +
              '</div>' +
            '</fieldset>' +
            '<div class="field"><label for="bk-message">Additional Message <span class="opt">(optional)</span></label>' +
              '<textarea id="bk-message" name="message" rows="3"></textarea></div>' +
            '<p class="status" id="bkFormStatus" role="alert"></p>' +
            '<button type="submit" class="btn btn-green btn-block">Request Farm Visit</button>' +
          '</form>' +
        '</div>' +

        /* ---- Step 2: summary ---- */
        '<div id="bkStepSummary" hidden>' +
          '<p class="eyebrow">Please review</p>' +
          '<h2 id="bkSumTitle" tabindex="-1">Your Farm Visit Request</h2>' +
          '<dl class="summary" id="bkSummary"></dl>' +
          '<p class="notice"><strong>This is a request, not a confirmed booking.</strong> Your visit is confirmed only after the farm owner approves it, depending on availability.</p>' +
          '<div class="modal-actions">' +
            '<button type="button" class="btn btn-green" id="bkSend">Send Request via WhatsApp</button>' +
            '<button type="button" class="btn btn-ghost" id="bkEdit">Edit Details</button>' +
          '</div>' +
          '<p class="status" id="bkSendStatus" role="status" aria-live="polite"></p>' +
        '</div>' +
      '</div>';
    document.body.appendChild(modal);
    R.wireModal(modal);

    $('#bkForm', modal).addEventListener('submit', onSubmit);
    $('#bkEdit', modal).addEventListener('click', showForm);
    $('#bkSend', modal).addEventListener('click', onSend);
  }

  function showForm() {
    $('#bkStepSummary', modal).hidden = true;
    $('#bkStepForm', modal).hidden = false;
    $('#bk-name', modal).focus();
  }

  function onSubmit(e) {
    e.preventDefault();
    var f = e.target.elements, first = null;
    var today = todayString();
    var dateVal = f.date.value;
    var dateOk = /^\d{4}-\d{2}-\d{2}$/.test(dateVal) && dateVal >= today;
    var emailVal = f.email.value.trim();
    var visitors = parseInt(f.visitors.value, 10);
    var checks = [
      [f.name, f.name.value.trim().length > 1],
      [f.mobile, R.isPhone(f.mobile.value.trim())],
      [f.email, emailVal === '' || R.isEmail(emailVal)],
      [f.date, dateOk],
      [f.slot, f.slot.value !== ''],
      [f.visitors, visitors >= 1 && visitors <= (C.maxVisitors || 30) && String(visitors) === f.visitors.value.trim()]
    ];
    checks.forEach(function (c) {
      var bad = !c[1];
      R.setBad(c[0], bad);
      if (bad && !first) first = c[0];
    });
    var err = $('#bk-date-err', modal);
    err.textContent = dateVal && dateVal < today ? 'That date has already passed. Please choose today or a later date.' : 'Please choose a date from today onwards.';
    var st = $('#bkFormStatus', modal);
    if (first) { st.textContent = 'Please correct the highlighted fields.'; first.focus(); return; }
    st.textContent = '';

    data = {
      name: f.name.value.trim(), mobile: f.mobile.value.trim(), email: emailVal,
      date: dateVal, slot: f.slot.value, visitors: visitors,
      purpose: f.purpose.value, message: f.message.value.trim()
    };
    var rows = [
      ['Name', data.name], ['Mobile', data.mobile], ['Email', data.email || 'Not provided'],
      ['Preferred date', niceDate(data.date)], ['Preferred time', data.slot],
      ['Visitors', String(data.visitors)], ['Purpose', data.purpose],
      ['Message', data.message || 'None']
    ];
    $('#bkSummary', modal).innerHTML = rows.map(function (r) {
      return '<div><dt>' + r[0] + '</dt><dd>' + esc(r[1]) + '</dd></div>';
    }).join('');
    $('#bkSendStatus', modal).textContent = '';
    $('#bkStepForm', modal).hidden = true;
    $('#bkStepSummary', modal).hidden = false;
    $('#bkSumTitle', modal).focus();
  }

  function message() {
    var l = ['Hello ' + C.farmName + ', I would like to request a farm visit.', '',
      'Name: ' + data.name,
      'Contact number: ' + data.mobile];
    if (data.email) l.push('Email: ' + data.email);
    l.push('Preferred date: ' + niceDate(data.date),
      'Preferred time: ' + data.slot,
      'Number of visitors: ' + data.visitors,
      'Purpose of visit: ' + data.purpose);
    if (data.message) l.push('Message: ' + data.message);
    l.push('', 'I understand this is a request and the visit is subject to approval and availability.');
    return l.join('\n');
  }

  function onSend() {
    var opened = R.sendWhatsApp(message());
    $('#bkSendStatus', modal).textContent = opened
      ? 'WhatsApp should now be open with your request ready. Please press Send in WhatsApp. We have not received your request until you do, and your visit is not confirmed until the farm replies and approves it.'
      : '';
  }

  function open(trigger) {
    if (!modal) build();
    if (!modal._off) {
      $('#bk-date', modal).min = todayString();   // past dates cannot be picked
      $('#bkStepSummary', modal).hidden = true;
      $('#bkStepForm', modal).hidden = false;
    }
    R.openModal(modal, trigger);
  }

  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-open-booking]');
    if (!t) return;
    e.preventDefault();
    open(t);
  });
  // Allows a link such as  contact.html#book  to open the pop-up on arrival.
  if (location.hash === '#book') setTimeout(function () { open(null); }, 300);

  R.openBooking = open;
})();
