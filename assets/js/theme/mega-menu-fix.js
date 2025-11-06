document.addEventListener('DOMContentLoaded', () => {
  const triggers = document.querySelectorAll('.navPages-action.has-subMenu');

  triggers.forEach(trigger => {
    const submenuId = trigger.getAttribute('data-collapsible');
    const submenu = document.getElementById(submenuId);

    if (!submenu) return;

    trigger.addEventListener('click', e => {
      e.preventDefault();

      const isOpen = trigger.getAttribute('aria-expanded') === 'true';

      // Close all other submenus
      document.querySelectorAll('.navPage-subMenu[aria-hidden="false"]').forEach(openMenu => {
        if (openMenu !== submenu) {
          const focusEl = document.activeElement;
          if (openMenu.contains(focusEl)) focusEl.blur();
          openMenu.setAttribute('aria-hidden', 'true');
          const openTrigger = document.querySelector(`[aria-controls="${openMenu.id}"]`);
          if (openTrigger) openTrigger.setAttribute('aria-expanded', 'false');
        }
      });

      // Toggle this one
      if (!isOpen) {
        submenu.setAttribute('aria-hidden', 'false');
        trigger.setAttribute('aria-expanded', 'true');
      } else {
        const focusEl = document.activeElement;
        if (submenu.contains(focusEl)) focusEl.blur();
        submenu.setAttribute('aria-hidden', 'true');
        trigger.setAttribute('aria-expanded', 'false');
      }
    });
  });

  // Close menus when clicking outside
  document.addEventListener('click', e => {
    if (!e.target.closest('.navPages-item')) {
      document.querySelectorAll('.navPage-subMenu[aria-hidden="false"]').forEach(openMenu => {
        const focusEl = document.activeElement;
        if (openMenu.contains(focusEl)) focusEl.blur();
        openMenu.setAttribute('aria-hidden', 'true');
        const openTrigger = document.querySelector(`[aria-controls="${openMenu.id}"]`);
        if (openTrigger) openTrigger.setAttribute('aria-expanded', 'false');
      });
    }
  });
});
