/* AI Coding Mentor — Pricing / Pro checkout (v2.4.1).
   Pro is Rs. 89/month and removes ads. Everything else — lessons,
   trainer, mock tests, exams, certificates — is free for everyone.
   The Pay button calls POST /api/pro/order,
   which returns { orderId, amount, keyId } for a real Razorpay order.
   Razorpay Checkout (checkout.js, loaded from the CDN in pricing.html)
   opens with that keyId — no card details are ever typed into this site.
   If the backend returns { ok: false, error: 'payments_not_configured' },
   the Pay button shows an honest "Pro payments start soon" state.
   A payment is NEVER faked and no fake success is ever shown.
   After POST /api/pro/verify succeeds, Pro is marked active on-device
   with its expiry date. */
(function () {
  'use strict';

  var payBtn = document.getElementById('pay-btn');
  var statusEl = document.getElementById('pay-status');
  var proCard = document.getElementById('pro-card');
  var loginHint = document.getElementById('login-hint');
  if (!payBtn) return;

  function setStatus(msg, isError, showSpinner) {
    if (!statusEl) return;
    statusEl.textContent = '';
    if (showSpinner) {
      var sp = document.createElement('span');
      sp.className = 'pay-spinner';
      sp.setAttribute('aria-hidden', 'true');
      statusEl.appendChild(sp);
      statusEl.appendChild(document.createTextNode(' ' + (msg || '')));
    } else {
      statusEl.textContent = msg || '';
    }
    if (isError) {
      statusEl.setAttribute('role', 'alert');
      statusEl.style.cssText = 'display:block; border:2px solid var(--danger); background:var(--surface); color:var(--danger); font-weight:700; padding:12px 14px; border-radius:10px; margin-top:12px;';
    } else {
      statusEl.removeAttribute('role');
      statusEl.style.cssText = '';
    }
  }

  function refreshState() {
    var user = ACM.auth.currentUser();
    var pro = ACM.progress.get().pro || {};
    /* Logged-in users must never see the "log in before you pay" line. */
    if (loginHint) loginHint.style.display = user.guest ? '' : 'none';
    if (pro.active && pro.until) {
      payBtn.textContent = 'Pro active until ' + pro.until;
      payBtn.disabled = true;
      setStatus('You are Pro until ' + pro.until + '. Manage your plan in Settings.');
      return;
    }
    if (user.guest) {
      payBtn.textContent = 'Log in to get Pro — ₹89/month';
      setStatus('Pro needs a logged-in account so the payment and your Pro status can be linked to you.');
    }
  }

  /* The whole Pro card is tappable, not just the small Pay button:
     a tap anywhere on the card (title, features, empty space) starts
     the same pay flow. Taps on links inside the card (Log in) keep
     their normal behaviour. Keyboard: Enter/Space on the card pays. */
  function startPay() {
    var user = ACM.auth.currentUser();
    if (user.guest) {
      window.location.href = 'auth.html';
      return;
    }
    var pro = ACM.progress.get().pro || {};
    if (pro.active) return;
    if (payBtn.disabled) return;
    payBtn.disabled = true;
    setStatus('Creating your secure payment order… This can take a few seconds while the server wakes up — please wait.', false, true);
    ACM.api.post('/api/pro/order', { plan: 'pro' }).then(function (res) {
      if (!res || res.offline) {
        payBtn.disabled = false;
        setStatus('Pro payments cannot be started right now — the backend is resting. No money was taken. Please try again in a little while.', true);
        return;
      }
      if (res.ok === false && res.error === 'payments_not_configured') {
        payBtn.disabled = true;
        payBtn.textContent = 'Pro payments start soon';
        setStatus('Pro payments are not set up yet. The Pro plan (₹89/month) will open for payment soon — nothing has been charged and no payment was taken.');
        return;
      }
      if (res.ok === false || !res.orderId || !res.keyId) {
        payBtn.disabled = false;
        var orderErr = res && res.error ? String(res.error).replace(/\.+$/, '') : '';
        setStatus('The payment order could not be created' + (orderErr ? ': ' + orderErr : '') + '. No money was taken. Please try again.', true);
        return;
      }
      if (typeof Razorpay === 'undefined') {
        payBtn.disabled = false;
        setStatus('The secure payment window (Razorpay) could not be loaded. Check your connection and try again. No money was taken.');
        return;
      }
      var options = {
        key: res.keyId,
        amount: res.amount,
        currency: 'INR',
        name: 'AI Coding Mentor',
        description: 'Pro — ₹89/month',
        order_id: res.orderId,
        prefill: { name: user.name || '', email: user.email || '' },
        theme: { color: '#4f46e5' },
        handler: function (response) {
          setStatus('Verifying your payment…');
          ACM.api.post('/api/pro/verify', {
            orderId: res.orderId,
            paymentId: response.razorpay_payment_id,
            signature: response.razorpay_signature
          }).then(function (v) {
            if (v && v.ok !== false && (v.active || v.ok)) {
              var p = ACM.progress.get();
              var until = v.until || v.proUntil || null;
              if (!until) {
                var d = new Date();
                d.setMonth(d.getMonth() + 1);
                until = d.toISOString().slice(0, 10);
              }
              p.pro = { active: true, until: until };
              ACM.progress.save(p);
              payBtn.disabled = true;
              payBtn.textContent = 'Pro active until ' + until;
              setStatus('Payment verified — Pro is active until ' + until + '. Welcome to Pro!');
              ACM.toast('Pro activated until ' + until + '.');
            } else {
              payBtn.disabled = false;
              setStatus('Your payment could not be verified' + (v && v.error ? ': ' + v.error : '') + '. If money was taken, it will be refunded automatically by Razorpay — please contact support from the Help page.');
            }
          }).catch(function () {
            payBtn.disabled = false;
            setStatus('Your payment could not be verified right now. Do not pay again — check Settings in a little while, or contact support from the Help page.');
          });
        },
        modal: {
          ondismiss: function () {
            payBtn.disabled = false;
            setStatus('Payment window closed. No money was taken.');
          }
        }
      };
      var rzp = new Razorpay(options);
      rzp.on('payment.failed', function (resp) {
        payBtn.disabled = false;
        setStatus('Payment failed' + (resp && resp.error && resp.error.description ? ': ' + resp.error.description : '') + '. No money was taken.');
      });
      rzp.open();
    }).catch(function () {
      payBtn.disabled = false;
      setStatus('Pro payments cannot be started right now. No money was taken. Please try again in a little while.', true);
    });
  }

  payBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    startPay();
  });
  if (proCard) {
    proCard.addEventListener('click', function (e) {
      if (e.target && e.target.closest && e.target.closest('a, button')) return;
      startPay();
    });
    proCard.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        startPay();
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    ACM.nav.render();
    refreshState();
  });
  if (document.readyState !== 'loading') refreshState();
})();
