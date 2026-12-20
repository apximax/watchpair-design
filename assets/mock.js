// Fills every [data-mock] element with the shared screen mock.
const MOCK_HTML = `
  <div class="m-snow" aria-hidden="true"></div>
  <div class="m-drift" aria-hidden="true"></div>
  <div class="m-baubles" aria-hidden="true"></div>
  <div class="m-garland" aria-hidden="true"></div>
  <div class="m-title">
    <span class="m-lights"><i></i><i></i><i></i></span>
    <span class="m-brand">watchpair</span>
    <span class="m-code"><b>K7QM-9XHP-2RTD</b><span class="m-iconbtn">⧉</span></span>
    <span class="m-sp"></span>
    <span class="m-pill"><span class="d"></span>Connected <small>· 24 ms</small></span>
    <span class="m-lang"><b>EN</b><i>UA</i></span>
    <span class="m-theme" role="button" title="Theme"><i class="t-na" data-t="night-aurora" title="Night Aurora"></i><i class="t-cg" data-t="cinema-glass" title="Cinema Glass"></i><i class="t-ny" data-t="new-year" title="New Year Night"></i></span>
    <span class="m-iconbtn">⚙</span>
  </div>
  <div class="m-body">
    <div>
      <h3 class="m-h">Choose what to share</h3>
      <p class="m-sub">Your peer sees exactly this, with system audio.</p>
      <div class="m-row">
        <div class="m-tabs"><span class="on">Screens</span><span>Windows</span></div>
        <span class="m-sp"></span>
        <span class="m-btn ghost">↻ Refresh</span>
      </div>
      <div class="m-grid">
        <div class="m-src"><div class="m-shot s1"></div><div class="m-cap"><i style="background:#5d6b92"></i><span>Built-in Retina</span></div></div>
        <div class="m-src on"><div class="m-shot s2"></div><div class="m-cap"><i style="background:#e0875a"></i><span>LG UltraFine</span></div></div>
        <div class="m-src"><div class="m-shot s3"></div><div class="m-cap"><i style="background:#ff7a3d"></i><span>VLC — movie.mkv</span></div></div>
        <div class="m-src"><div class="m-shot s4"></div><div class="m-cap"><i style="background:#d33"></i><span>YouTube — Chrome</span></div></div>
        <div class="m-src"><div class="m-shot s5"></div><div class="m-cap"><i style="background:#9b7bd8"></i><span>IINA</span></div></div>
        <div class="m-src"><div class="m-shot s6"></div><div class="m-cap"><i style="background:#c9c2b3"></i><span>Notes</span></div></div>
      </div>
    </div>
    <div>
      <div class="m-preview"><span class="m-badge"><i></i>Preview · muted</span><span class="m-res">2560×1440 · 60</span></div>
      <div class="m-meter"><span class="lbl">System audio</span><div class="m-seg">
        <i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="hi"></i><i class="hi"></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>
      </div></div>
      <div class="m-chips"><span class="m-chip">H.264 · hw</span><span class="m-chip">60 fps</span><span class="m-chip">stereo 48 kHz</span></div>
      <div class="m-note"><span>♪</span><div><b>No system audio yet</b>Play something to check that your peer will hear it.</div></div>
      <div class="m-actions"><span class="m-btn">Cancel</span><span class="m-btn primary">Start sharing <kbd>↵</kbd></span></div>
    </div>
  </div>
  <div class="m-comp">
    <span class="m-btn primary">Create session</span>
    <span class="m-btn">Copy code</span>
    <span class="m-btn ghost">Leave</span>
    <span class="m-btn danger">Stop sharing</span>
    <span class="m-input focus">K7QM-9XHP-</span>
    <span class="m-pill warn"><span class="d"></span>Reconnecting… <small>12 s</small></span>
    <span class="m-pill bad"><span class="d"></span>Disconnected</span>
  </div>
`;
for (const el of document.querySelectorAll('[data-mock]')) el.innerHTML = MOCK_HTML;
