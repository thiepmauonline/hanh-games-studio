const stage = document.querySelector('#stage');
const loader = document.querySelector('#loader');
const progress = loader.querySelector('progress');
const full = document.querySelector('#full');
if (!document.fullscreenEnabled) full.style.visibility = 'hidden';
full.onclick = () => stage.requestFullscreen().catch(console.warn);

function failed(error) {
  console.error(error);
  progress.hidden = true;
  loader.querySelector('span').hidden = true;
  document.querySelector('#error').hidden = false;
}
const prefix = 'game/Build/PearlDrift';
const script = document.createElement('script');
script.src = prefix + '.loader.js';
script.onerror = failed;
script.onload = async () => {
  try {
    await createUnityInstance(document.querySelector('canvas'), {
      dataUrl: prefix + '.data',
      frameworkUrl: prefix + '.framework.js',
      codeUrl: prefix + '.wasm',
      streamingAssetsUrl: 'game/StreamingAssets',
      companyName: 'Hanh Games Studio',
      productName: 'Pearl Drift',
      productVersion: '1.0',
      devicePixelRatio: Math.min(2, window.devicePixelRatio || 1),
      showBanner: (msg, type) => type === 'error' ? failed(msg) : console.warn(msg)
    }, value => progress.value = value);
    loader.hidden = true;
  } catch (error) { failed(error); }
};
document.head.append(script);
