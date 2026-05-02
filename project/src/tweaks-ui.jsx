// Tweaks UI for the prototype
window.TweaksUI = function TweaksUI({ tweaks, setTweak }) {
  return (
    <window.TweaksPanel>
      <window.TweakSection label="Headline" />
      <window.TweakRadio label="Style"
        value={tweaks.headlineMode}
        options={['classic', 'punchy']}
        onChange={(v) => setTweak('headlineMode', v)} />
      <window.TweakSection label="Visualization" />
      <window.TweakRadio label="Layout"
        value={tweaks.vizMode}
        options={['both', 'bar-only', 'donut-only']}
        onChange={(v) => setTweak('vizMode', v)} />
      <window.TweakSection label="Background" />
      <window.TweakToggle label="Dot grid"
        value={tweaks.dotGrid}
        onChange={(v) => setTweak('dotGrid', v)} />
      <window.TweakSection label="Accents" />
      <window.TweakColor label="Rust"
        value={tweaks.accentRust}
        onChange={(v) => setTweak('accentRust', v)} />
      <window.TweakColor label="Wine"
        value={tweaks.accentWine}
        onChange={(v) => setTweak('accentWine', v)} />
    </window.TweaksPanel>
  );
};
