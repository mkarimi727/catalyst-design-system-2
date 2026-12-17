/* HomeRowCard page spec (Dec 11). One ranked item on the Home list. Try it = the top item (wide). */
window.CATALYST_PAGE = (function () {
  const h = React.createElement;
  const I = IFS;
  const noop = () => {};
  const wrap = node => h('div', { style: { inlineSize: '100%' } }, node);
  const metrics = [{ value: '$18.1M', label: 'CPV' }, { value: '1,345 V/$K', label: 'V/C' }];
  const item = { title: 'East feeders · Cable replacement', badge: 'Explore', description: 'Four cable sections flagged before storm season.' };
  const row = p => wrap(h(I.HomeRowCard, Object.assign({ rank: 2, title: 'North substation · Relay upgrade', badge: 'Build', description: 'Protection relays past their service life.', metrics: [{ value: '$8.6M', label: 'CPV' }, { value: '2,092 V/$K', label: 'V/C' }], onOpen: noop }, p)));
  // Reorder: a working list. The middle row is drawn hovered, so its handle shows; the others show theirs on hover and keyboard focus.
  const QUEUE = [
    { id: 'relay', title: 'North substation · Relay upgrade', badge: 'Build', description: 'Protection relays past their service life.', metrics: [{ value: '$8.6M', label: 'CPV' }] },
    { id: 'poles', title: 'West lines · Pole replacement', badge: 'Plan', description: 'Wood poles rated poor in the last inspection.', metrics: [{ value: '$6.2M', label: 'CPV' }], state: 'hover' },
    { id: 'transformer', title: 'South yard · Transformer refurbishment', badge: 'Explore', description: 'Oil tests show early wear.', metrics: [{ value: '$4.9M', label: 'CPV' }] },
  ];
  function Reorder() {
    const [list, setList] = React.useState(QUEUE);
    const move = (from, to) => setList(l => { const n = l.slice(); n.splice(to, 0, n.splice(from, 1)[0]); return n; });
    return h('div', { style: { inlineSize: '100%', display: 'flex', flexDirection: 'column', gap: 'var(--space-200)' } },
      list.map(({ id, ...p }, i) => h(I.HomeRowCard, Object.assign({ key: id, rank: i + 2, index: i, count: list.length, onMove: move, onOpen: noop }, p))));
  }
  return {
    rowsWide: true,
    name: 'HomeRowCard',
    try: {
      wide: true,
      render: () => wrap(h(I.HomeRowCard, Object.assign({ type: 'primary', rank: 1, metrics, onOpen: noop }, item))),
      code: '<IFS.HomeRowCard type="primary" rank={1} title="East feeders · Cable replacement" badge="Explore" description="…" metrics={[{ value: "$18.1M", label: "CPV" }, …]} onOpen={…} />',
    },
    rows: {
      variants: [
        { name: 'Secondary', code: 'type="secondary"', text: 'Every item after the first: shorter, metrics in their own columns.', render: () => row({}) },
        { name: 'Live alert', code: 'liveAlert={…}', text: 'A live event on the item, such as a storm warning.', render: () => row({ liveAlert: { type: 'storm', state: 'confirmed', label: 'Storm warning' } }) },
        { name: 'Collaboration', code: 'collaboration={…}', text: 'The avatar of someone working on it now.', render: () => row({ collaboration: { initials: 'AL', type: 'blue', size: 's' } }) },
        { name: 'Reorder', code: 'onMove={…}', text: 'A drag handle appears beside the rank on hover and keyboard focus. Drag it to move the row, or focus it and press Space, then the up and down arrows. Move up and Move down are also in the ⋯ menu. Try it here.', render: () => h(Reorder) },
      ],
      states: [
        { name: 'Hover', code: 'state="hover"', text: 'Under the pointer: the ⋯ menu shows before the open button.', render: () => row({ state: 'hover', menu: [{ label: 'Dismiss', icon: 'system-close' }] }) },
        { name: 'Focus', code: 'state="focus"', text: 'Keyboard focus shows the focus ring.', render: () => row({ state: 'focus', menu: [{ label: 'Dismiss', icon: 'system-close' }] }) },
        { name: 'Loading', code: 'loading', text: 'A skeleton while the item loads.', render: () => wrap(h(I.HomeRowCard, { rank: 2, loading: true })) },
      ],
    },
  };
})();
