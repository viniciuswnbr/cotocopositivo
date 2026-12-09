/**
 * canvas-exporter.js — Gerador e Exportador de Cartões Visuais (1080x1350)
 * Ecossistema @cotocopositivo
 */
(function (root) {
  'use strict';

  function drawRoundedRect(ctx, x, y, w, h, r) {
    var radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  function wrapLines(ctx, text, maxWidth) {
    var words = String(text || '').trim().split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    var lines = [];
    var current = words[0];
    for (var i = 1; i < words.length; i += 1) {
      var candidate = current + ' ' + words[i];
      if (ctx.measureText(candidate).width <= maxWidth) {
        current = candidate;
      } else {
        lines.push(current);
        current = words[i];
      }
    }
    lines.push(current);
    return lines;
  }

  function renderGiftCard(canvas, opts) {
    if (!canvas) return null;
    var options = opts || {};
    var sender = (options.senderName || '').trim() || 'Alguém Especial';
    var recipient = (options.recipientName || '').trim();
    var defaultMsg = options.defaultMessage ||
      '5 minutos por manhã para desacelerar a mente, organizar suas prioridades e viver com mais leveza.';
    var customMsg = (options.customMessage || '').trim() || defaultMsg;
    var accessUrl = options.accessUrl || 'https://cotocopositivo.vercel.app/obrigado-desafio';
    var isEn = options.lang === 'en';
    var isSquare = options.size === 'square' || (options.width === 1080 && options.height === 1080);

    var W = options.width || 1080;
    var H = options.height || (isSquare ? 1080 : 1350);
    canvas.width = W;
    canvas.height = H;
    var ctx = canvas.getContext('2d');

    // Background gradient
    var bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#07111F');
    bg.addColorStop(0.55, '#0B1D33');
    bg.addColorStop(1, '#082F49');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Subtle radial glows
    var glow1 = ctx.createRadialGradient(200, 220, 10, 200, 220, 420);
    glow1.addColorStop(0, 'rgba(0, 240, 255, 0.16)');
    glow1.addColorStop(1, 'rgba(0, 240, 255, 0)');
    ctx.fillStyle = glow1;
    ctx.fillRect(0, 0, W, H);

    var glow2 = ctx.createRadialGradient(880, H - 200, 10, 880, H - 200, 440);
    glow2.addColorStop(0, 'rgba(255, 215, 0, 0.14)');
    glow2.addColorStop(1, 'rgba(255, 215, 0, 0)');
    ctx.fillStyle = glow2;
    ctx.fillRect(0, 0, W, H);

    // Outer card frame
    ctx.strokeStyle = 'rgba(0, 240, 255, 0.35)';
    ctx.lineWidth = 3;
    drawRoundedRect(ctx, 48, 48, W - 96, H - 96, 40);
    ctx.stroke();

    // Top badge
    var topPad = isSquare ? 84 : 104;
    ctx.fillStyle = 'rgba(255, 215, 0, 0.14)';
    drawRoundedRect(ctx, 96, topPad, 470, 56, 28);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 215, 0, 0.55)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#FFD700';
    ctx.font = '800 22px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.textBaseline = 'middle';
    ctx.fillText(isEn ? '🎁 SPECIAL GIFT • @cotocopositivo' : '🎁 PRESENTE ESPECIAL • @cotocopositivo', 124, topPad + 28);

    // Recipient tag (optional)
    var yCursor = isSquare ? 190 : 230;
    if (recipient) {
      ctx.fillStyle = '#38BDF8';
      ctx.font = '700 30px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText((isEn ? 'For: ' : 'Para: ') + recipient, 96, yCursor);
      yCursor += isSquare ? 46 : 56;
    }

    // Main headline
    var headline = isEn
      ? (options.headlineEn ? options.headlineEn.replace('{sender}', sender) : 'A gift from ' + sender + ' to brighten your next 30 days')
      : (options.headlinePt ? options.headlinePt.replace('{sender}', sender) : 'Um presente de ' + sender + ' para iluminar seus próximos 30 dias');
    ctx.fillStyle = '#F8FAFC';
    ctx.font = isSquare ? '800 46px "Plus Jakarta Sans", system-ui, sans-serif' : '800 54px "Plus Jakarta Sans", system-ui, sans-serif';
    var lineStep = isSquare ? 58 : 68;
    var headLines = wrapLines(ctx, headline, W - 192);
    for (var i = 0; i < headLines.length; i += 1) {
      ctx.fillText(headLines[i], 96, yCursor + i * lineStep);
    }
    yCursor += headLines.length * lineStep + (isSquare ? 28 : 44);

    // Personal message box
    var msgBoxH = isSquare ? 225 : 320;
    ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
    drawRoundedRect(ctx, 96, yCursor, W - 192, msgBoxH, 28);
    ctx.fill();
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#94A3B8';
    ctx.font = '700 20px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(isEn ? 'PERSONAL NOTE' : 'MENSAGEM PERSONALIZADA', 136, yCursor + 42);

    ctx.fillStyle = '#E2E8F0';
    ctx.font = isSquare ? '500 28px "Plus Jakarta Sans", system-ui, sans-serif' : '500 32px "Plus Jakarta Sans", system-ui, sans-serif';
    var maxMsgLines = isSquare ? 3 : 5;
    var msgLines = wrapLines(ctx, '"' + customMsg + '"', W - 272).slice(0, maxMsgLines);
    for (var j = 0; j < msgLines.length; j += 1) {
      ctx.fillText(msgLines[j], 136, yCursor + 98 + j * 42);
    }

    // Protocol summary card
    var boxY = isSquare ? 720 : 900;
    var boxH = isSquare ? 185 : 200;
    ctx.fillStyle = 'rgba(2, 132, 199, 0.14)';
    drawRoundedRect(ctx, 96, boxY, W - 192, boxH, 24);
    ctx.fill();
    ctx.strokeStyle = 'rgba(0, 240, 255, 0.3)';
    ctx.lineWidth = 2;
    ctx.stroke();

    var productTitle = options.productTitle ||
      (isEn ? '30-Day Mental Clarity Challenge' : 'Desafio 30 Dias de Clareza Mental');
    var productSubtitle = options.productSubtitle ||
      (isEn ? 'Printable 30-Day PDF Planner + 7 Guided Morning Audios' : 'Planner PDF 30 Dias Imprimível + 7 Áudios Matinais Guiados');

    ctx.fillStyle = '#00F0FF';
    ctx.font = '800 26px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(productTitle, 136, boxY + 52);
    ctx.fillStyle = '#CBD5E1';
    ctx.font = '500 23px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(productSubtitle, 136, boxY + 98);
    ctx.fillStyle = '#FFD700';
    ctx.font = '700 22px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(
      (isEn ? 'Access link: ' : 'Acesso após confirmação: ') + accessUrl.replace(/^https?:\/\//, ''),
      136,
      boxY + 146
    );

    // Footer
    ctx.fillStyle = '#94A3B8';
    ctx.font = '600 22px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText('cotocopositivo.vercel.app', 96, H - 92);
    ctx.fillStyle = '#38BDF8';
    ctx.font = '700 22px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText('@cotocopositivo', W - 290, H - 92);

    return canvas;
  }

  function downloadPng(canvas, filename) {
    if (!canvas) return;
    var link = document.createElement('a');
    link.download = filename || 'presente-cotocopositivo-30-dias.png';
    link.href = canvas.toDataURL('image/png');
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  function shareCard(canvas, opts) {
    var options = opts || {};
    var text = options.text || 'Um presente para iluminar seus próximos 30 dias!';
    var url = options.url || 'https://cotocopositivo.vercel.app/obrigado-desafio';
    var fullText = text + ' ' + url;

    if (navigator.share && canvas && canvas.toBlob) {
      canvas.toBlob(function (blob) {
        if (!blob) {
          window.open('https://api.whatsapp.com/send?text=' + encodeURIComponent(fullText), '_blank', 'noopener');
          return;
        }
        var file = new File([blob], 'presente-30-dias.png', { type: 'image/png' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          navigator.share({
            title: options.title || 'Presente @cotocopositivo',
            text: fullText,
            files: [file]
          }).catch(function () {});
        } else {
          window.open('https://api.whatsapp.com/send?text=' + encodeURIComponent(fullText), '_blank', 'noopener');
        }
      }, 'image/png');
      return;
    }

    window.open('https://api.whatsapp.com/send?text=' + encodeURIComponent(fullText), '_blank', 'noopener');
  }

  function injectModalStyles() {
    if (document.getElementById('cotoco-gift-modal-styles')) return;
    var style = document.createElement('style');
    style.id = 'cotoco-gift-modal-styles';
    style.textContent = [
      '.cotoco-gift-backdrop{position:fixed;inset:0;background:rgba(7,17,31,0.84);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;z-index:99999;padding:16px;}',
      '.cotoco-gift-modal{background:#0F172A;color:#F8FAFC;border:1px solid rgba(56,189,248,0.4);border-radius:20px;max-width:760px;width:100%;max-height:92vh;overflow-y:auto;padding:24px;box-shadow:0 24px 60px rgba(0,0,0,0.45);font-family:"Plus Jakarta Sans",system-ui,sans-serif;}',
      '.cotoco-gift-header{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:14px;}',
      '.cotoco-gift-close{background:rgba(148,163,184,0.16);border:1px solid rgba(148,163,184,0.3);color:#F8FAFC;border-radius:10px;padding:6px 12px;cursor:pointer;font-weight:700;}',
      '.cotoco-gift-grid{display:grid;grid-template-columns:1fr 1fr;gap:20px;align-items:start;}',
      '@media(max-width:720px){.cotoco-gift-grid{grid-template-columns:1fr;}}',
      '.cotoco-gift-field{display:flex;flex-direction:column;gap:6px;margin-bottom:12px;}',
      '.cotoco-gift-field label{font-size:0.82rem;font-weight:700;color:#CBD5E1;}',
      '.cotoco-gift-field input,.cotoco-gift-field textarea{background:#091120;border:1px solid rgba(56,189,248,0.3);color:#F8FAFC;border-radius:10px;padding:10px 12px;font:inherit;font-size:0.9rem;}',
      '.cotoco-gift-canvas{width:100%;height:auto;border-radius:14px;border:1px solid rgba(56,189,248,0.35);display:block;background:#07111F;}',
      '.cotoco-gift-actions{display:flex;flex-direction:column;gap:8px;margin-top:10px;}',
      '.cotoco-gift-btn-primary{background:linear-gradient(135deg,#FFD700,#F59E0B);color:#082F49;font-weight:800;border:none;border-radius:12px;padding:12px 16px;cursor:pointer;text-align:center;text-decoration:none;font-size:0.92rem;}',
      '.cotoco-gift-btn-secondary{background:rgba(2,132,199,0.18);color:#38BDF8;border:1px solid rgba(56,189,248,0.4);font-weight:700;border-radius:12px;padding:10px 14px;cursor:pointer;font-size:0.88rem;}'
    ].join('');
    document.head.appendChild(style);
  }

  function openGiftModal(opts) {
    injectModalStyles();
    var existing = document.getElementById('cotoco-gift-modal-backdrop');
    if (existing) existing.remove();

    var checkoutUrl = (opts && opts.checkoutUrl) ||
      (root.COTOCO_FUNNEL && root.COTOCO_FUNNEL.buildCheckoutUrl
        ? root.COTOCO_FUNNEL.buildCheckoutUrl({ defaults: { utm_content: 'gift_friend' } })
        : 'https://pay.hotmart.com/L108783003K?off=tjxbvq00');
    var accessUrl = (opts && opts.accessUrl) || 'https://cotocopositivo.vercel.app/obrigado-desafio';
    var priceLabel = (opts && opts.priceLabel) || 'R$ 19,90';
    var defaultMessage = (opts && opts.defaultMessage) || '';
    var canvasWidth = (opts && opts.width) || (opts && opts.size === 'square' ? 1080 : 1080);
    var canvasHeight = (opts && opts.height) || (opts && opts.size === 'square' ? 1080 : 1350);
    var placeholderMsg = (opts && opts.placeholderMessage) ||
      'Lembrei de você para fazermos esses 30 dias com mais calma e foco.';
    var accessHintPath = accessUrl.replace(/^https?:\/\/[^/]+/, '') || '/obrigado-desafio';
    var downloadFilename = (opts && opts.filename) || 'presente-desafio-30-dias.png';
    var shareTitle = (opts && opts.shareTitle) || 'Presente: Desafio 30 Dias de Clareza Mental';
    var shareTextPrefix = (opts && opts.shareTextPrefix) || 'Um presente de {sender} para iluminar seus próximos 30 dias! Acesse o protocolo após a confirmação:';
    var lang = (document.documentElement.lang || '').toLowerCase().startsWith('en') ? 'en' : 'pt';

    var backdrop = document.createElement('div');
    backdrop.id = 'cotoco-gift-modal-backdrop';
    backdrop.className = 'cotoco-gift-backdrop';
    backdrop.innerHTML = [
      '<div class="cotoco-gift-modal" role="dialog" aria-modal="true" aria-labelledby="gift-modal-title">',
      '  <div class="cotoco-gift-header">',
      '    <div>',
      '      <span style="font-size:0.74rem;font-weight:800;color:#FFD700;letter-spacing:0.08em;text-transform:uppercase;">🎁 Presentear um Amigo</span>',
      '      <h2 id="gift-modal-title" style="font-size:1.25rem;margin-top:2px;">Personalize seu Cartão de Presente</h2>',
      '    </div>',
      '    <button type="button" class="cotoco-gift-close" id="gift-close-btn">✕ Fechar</button>',
      '  </div>',
      '  <div class="cotoco-gift-grid">',
      '    <div>',
      '      <div class="cotoco-gift-field">',
      '        <label for="gift-sender-input">Seu Nome</label>',
      '        <input id="gift-sender-input" type="text" placeholder="Ex.: Vinicius" maxlength="36">',
      '      </div>',
      '      <div class="cotoco-gift-field">',
      '        <label for="gift-recipient-input">Nome do Amigo (opcional)</label>',
      '        <input id="gift-recipient-input" type="text" placeholder="Ex.: Marina" maxlength="36">',
      '      </div>',
      '      <div class="cotoco-gift-field">',
      '        <label for="gift-message-input">Mensagem Personalizada</label>',
      '        <textarea id="gift-message-input" rows="3" maxlength="160" placeholder="' + placeholderMsg + '"></textarea>',
      '      </div>',
      '      <div class="cotoco-gift-actions">',
      '        <a id="gift-checkout-link" href="' + checkoutUrl + '" target="_blank" rel="noopener" class="cotoco-gift-btn-primary">🛒 1. Comprar Presente na Hotmart (' + priceLabel + ') ↗</a>',
      '        <button type="button" id="gift-download-btn" class="cotoco-gift-btn-secondary">⬇️ 2. Baixar Cartão Visual (PNG)</button>',
      '        <button type="button" id="gift-share-btn" class="cotoco-gift-btn-secondary">💬 3. Enviar Cartão + Link de Acesso</button>',
      '      </div>',
      '      <p style="font-size:0.78rem;color:#94A3B8;margin-top:10px;line-height:1.45;">Após concluir o pagamento na Hotmart, envie o cartão gerado e o link de acesso (<code>' + accessHintPath + '</code>) para o seu amigo.</p>',
      '    </div>',
      '    <div>',
      '      <canvas id="gift-preview-canvas" class="cotoco-gift-canvas" width="' + canvasWidth + '" height="' + canvasHeight + '"></canvas>',
      '    </div>',
      '  </div>',
      '</div>'
    ].join('');

    document.body.appendChild(backdrop);

    var senderInput = document.getElementById('gift-sender-input');
    var recipientInput = document.getElementById('gift-recipient-input');
    var msgInput = document.getElementById('gift-message-input');
    var canvas = document.getElementById('gift-preview-canvas');

    function refreshCard() {
      renderGiftCard(canvas, {
        senderName: senderInput.value,
        recipientName: recipientInput.value,
        customMessage: msgInput.value,
        defaultMessage: defaultMessage,
        accessUrl: accessUrl,
        width: canvasWidth,
        height: canvasHeight,
        size: opts && opts.size,
        productTitle: opts && opts.productTitle,
        productSubtitle: opts && opts.productSubtitle,
        headlinePt: opts && opts.headlinePt,
        headlineEn: opts && opts.headlineEn,
        lang: lang
      });
    }

    senderInput.addEventListener('input', refreshCard);
    recipientInput.addEventListener('input', refreshCard);
    msgInput.addEventListener('input', refreshCard);

    document.getElementById('gift-download-btn').addEventListener('click', function () {
      downloadPng(canvas, downloadFilename);
    });

    document.getElementById('gift-share-btn').addEventListener('click', function () {
      var sender = (senderInput.value || '').trim() || 'um amigo';
      shareCard(canvas, {
        title: shareTitle,
        text: shareTextPrefix.replace('{sender}', sender),
        url: accessUrl
      });
    });

    document.getElementById('gift-close-btn').addEventListener('click', function () {
      backdrop.remove();
    });
    backdrop.addEventListener('click', function (ev) {
      if (ev.target === backdrop) backdrop.remove();
    });

    refreshCard();
  }

  root.CotocoCanvasExporter = {
    renderGiftCard: renderGiftCard,
    downloadPng: downloadPng,
    shareCard: shareCard,
    openGiftModal: openGiftModal
  };
})(typeof window !== 'undefined' ? window : globalThis);
