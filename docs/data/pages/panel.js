/* Panel page spec (Dec 11). Docked: the side panel in the page layout (no scrim, no focus trap), folds to a rail. Floating (was Drawer): over the page, shown in place here (inline). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const noop = () => {};
  // A panel fills the height it is given: a fixed demo height (layout geometry, not a token)
  const box = (node, tall) => h('div', { style: { blockSize: tall ? '22rem' : '12rem', display: 'flex', justifyContent: 'center' } }, node);
  const floating = (props, t) => h(I.Panel, Object.assign({ variant: 'floating', inline: true, title: 'Investment details' }, props), t && body(t));
  const body = t => h('p', { className: 't-body-m-regular' }, t);
  return {
    rowsWide: true,
    name: 'Panel',
    try: {
      render: () => box(h(I.Panel, { title: 'Readiness evaluation' }, body('3 of 5 checks passed. Add a cost estimate to finish.')), true),
      code: '<IFS.Panel title="Readiness evaluation">…</IFS.Panel>',
    },
    rows: {
      variants: [
        { name: 'Docked', code: 'variant="docked"', text: 'The default. Part of the page layout, for context people need all the time.', render: () => box(h(I.Panel, { title: 'Readiness evaluation' }, body('3 of 5 checks passed.'))) },
        { name: 'Floating (drawer)', code: 'variant="floating"', text: 'Over the page from a screen edge, for a task or detail people open when they need it. Esc or ✕ closes it.', render: () => floating({ height: 200, subtitle: 'Substation upgrade' }, 'Replaces two transformers at the north yard.') },
        { name: 'Docked, collapsed', code: 'expanded={false}', text: 'A 48 px rail with only the expand button.', render: () => box(h(I.Panel, { title: 'Readiness evaluation', defaultExpanded: false })) },
        { name: 'Docked, with close', code: 'onClose', text: 'A ✕ instead of the fold button; the panel then never folds.', render: () => box(h(I.Panel, { title: 'Details', showEvidence: false, onClose: noop }, body('Pole replacement'))) },
        { name: 'Docked, with actions', code: 'actions={…}', text: 'The panel’s own buttons in its header.', render: () => box(h(I.Panel, { title: 'Comments', showEvidence: false, actions: h(I.Button, { type: 'tertiary', size: 's', iconLeft: 'system-plus' }, 'Add') }, body('No comments yet.'))) },
        { name: 'Floating, folded', code: 'variant="floating" expanded={false}', text: 'Only the header shows; the fold button opens it again.', render: () => floating({ defaultExpanded: false }) },
        { name: 'Floating, with tabs', code: 'variant="floating" tabs={…}', text: 'Tabs under the header switch the panel’s views.', render: () => floating({ height: 200, tabs: h(I.Tabs, { 'aria-label': 'View', defaultValue: 'summary', items: [{ value: 'summary', label: 'Summary' }, { value: 'history', label: 'History' }] }) }, 'Estimated cost $4.2M.') },
        { name: 'Floating, blocking', code: 'variant="floating" dismissible={false}', text: 'No ✕ and no fold, for a task that must finish first.', render: () => floating({ height: 160, title: 'Finish the import', dismissible: false }, 'Importing 120 assets.') },
      ],
      sizes: [
        { name: 'Small', code: 'variant="floating" size="small"', text: 'The default, the same width as a docked panel (380 px).', render: () => floating({ height: 180, size: 'small' }, 'Replaces two transformers at the north yard.') },
        { name: 'Large', code: 'variant="floating" size="large"', text: 'Floating only: 600 px, for wider content; a header button switches it.', render: () => floating({ height: 180, size: 'large' }, 'Replaces two transformers at the north yard.') },
      ],
      states: [
        { name: 'Errors', code: 'dot="error"', text: 'A red dot on the rail: errors or open questions inside.', render: () => box(h(I.Panel, { title: 'Readiness evaluation', defaultExpanded: false, dot: 'error' })) },
        { name: 'Warnings', code: 'dot="warning"', text: 'An orange dot on the rail: only warnings inside.', render: () => box(h(I.Panel, { title: 'Readiness evaluation', defaultExpanded: false, dot: 'warning' })) },
      ],
    },
  };
})();
