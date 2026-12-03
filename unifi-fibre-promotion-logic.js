/* Package amounts are in MYR. Each entry represents one mutually exclusive offer.
   All home plan prices are supplied reference data pending owner approval. */
(() => {
  'use strict';

  const packages = {
    '100': {
      speed: '100Mbps', upload: '50Mbps', router: 'Wi-Fi 6 Router',
      description: 'For smaller households, apartments and everyday browsing.',
      offers: [{ id: 'free', fee: 89, freeMonths: 6, contract: 27 }],
    },
    '300': {
      speed: '300Mbps', upload: '50Mbps', router: 'Wi-Fi 6 Router', tier: 'Great value',
      description: 'For families, home offices and everyday entertainment.',
      offers: [
        { id: 'camera', fee: 59, introMonths: 10, regularFee: 129, device: '1 × AI Indoor Camera', contract: 27 },
        { id: 'free', fee: 129, freeMonths: 6, contract: 30 },
        { id: 'tv43', fee: 129, addOn: 20, device: '43-inch Smart TV', contract: 36 },
      ],
    },
    '500': {
      speed: '500Mbps', upload: '100Mbps', router: 'Wi-Fi 6 Router', tier: 'Higher speed',
      description: 'For streaming, gaming and multiple connected devices.',
      offers: [
        { id: 'camera', fee: 79, introMonths: 10, regularFee: 149, device: '1 × AI Indoor Camera', contract: 27 },
        { id: 'free', fee: 149, freeMonths: 6, contract: 30 },
        { id: 'tv55', fee: 149, addOn: 20, device: '55-inch Smart TV', contract: 36 },
        { id: 'tv65', fee: 149, addOn: 40, device: '65-inch Smart TV', contract: 36 },
      ],
    },
    '1000': {
      speed: '1Gbps', upload: '500Mbps', router: 'Wi-Fi 7 Router',
      description: 'For larger households with demanding connected lifestyles.',
      // Non-selectable reference. Availability needs owner confirmation.
      regularReference: { fee: 249, contract: 24 },
      offers: [
        { id: 'free', fee: 249, freeMonths: 6, contract: 30 },
        { id: 'tv65', fee: 249, addOn: 20, device: '65-inch Smart TV', contract: 36 },
        { id: 'tv75', fee: 249, addOn: 40, device: '75-inch Smart TV', contract: 36 },
      ],
    },
    '2000': {
      speed: '2Gbps', upload: '1Gbps', router: 'Wi-Fi 7 Router',
      description: 'For demanding households with several high-bandwidth devices.',
      offers: [{ id: 'standard', fee: 319, contract: 24 }],
    },
  };

  function displayOffer(offer) {
    const { fee, freeMonths, introMonths, regularFee, addOn, device, contract } = offer;
    const total = fee + (addOn || 0);
    let badge = 'Home fibre';
    let description = 'Monthly plan fee.';
    let option = badge;
    if (introMonths) {
      badge = `RM${fee}/mth + free AI Indoor Camera`;
      description = `First ${introMonths} months, then RM${regularFee}/mth.`;
      option = 'Intro price + free camera';
    } else if (freeMonths) {
      badge = `Free ${freeMonths} months`;
      description = `Includes ${freeMonths} months free, subject to promotion terms.`;
      option = badge;
    } else if (addOn) {
      badge = 'Smart TV bundle';
      description = `RM${fee}/mth fibre plan + RM${addOn}/mth TV add-on.`;
      option = device;
    }
    return {
      badge, description, option,
      price: `RM${total}`,
      unit: addOn ? '/mth total' : '/mth',
      contract: `${contract} months`,
      device: device ? (introMonths ? `${device} included free` : device) : '',
    };
  }

  // The build uses the same formatter to seed editable, static Elementor defaults.
  if (typeof module === 'object' && module.exports) {
    module.exports = { packages, displayOffer };
  }
  if (typeof document === 'undefined') return;

  function start() {
    let instance = 0;
    document.querySelectorAll('.uf-home-v3').forEach((root) => {
      // Elementor's URL-only media control can omit the alt on remote images.
      root.querySelectorAll('[class*="uf-photo-"]').forEach((widget) => {
        const context = widget.closest('.uf-photo-alt');
        const image = widget.querySelector('img');
        const alt = context?.querySelector('[data-uf-alt]')?.getAttribute('data-uf-alt');
        if (image && alt) image.alt = alt;
      });

      for (const [key, item] of Object.entries(packages)) {
        root.querySelectorAll(`.uf-plan-${key}`).forEach((card) => {
          const controls = card.querySelector('.uf-options');
          const status = card.querySelector('.uf-promo-status');
          if (!controls || !status || controls.dataset.ready) return;
          controls.dataset.ready = 'true';
          if (item.offers.length === 1) return;

          const group = document.createElement('fieldset');
          const legend = document.createElement('legend');
          const name = `uf-offer-${key}-${++instance}`;
          legend.textContent = 'Choose your offer';
          group.append(legend);

          function show(offer) {
            const view = displayOffer(offer);
            for (const field of ['badge', 'price', 'unit', 'description', 'contract', 'device']) {
              const element = card.querySelector(`[data-uf-field="${field}"]`);
              if (element) element.textContent = view[field];
            }
            status.textContent = `${view.badge}. ${view.price}${view.unit}. ${view.description} ${view.contract} contract. ${view.device}`;
          }

          item.offers.forEach((offer, index) => {
            const label = document.createElement('label');
            const input = document.createElement('input');
            input.type = 'radio';
            input.name = name;
            input.value = offer.id;
            input.checked = index === 0;
            input.addEventListener('change', () => { if (input.checked) show(offer); });
            label.append(input, document.createTextNode(displayOffer(offer).option));
            group.append(label);
          });
          controls.replaceChildren(group);
        });
      }
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
})();
