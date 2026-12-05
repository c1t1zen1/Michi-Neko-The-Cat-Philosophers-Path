const $ = (id) => document.getElementById(id);

export class MenuSystem {
  /**
   * @param {object} opts
   *   settings   SettingsManager
   *   audio      AudioManager
   *   ui         UI
   *   callbacks  { onStartNewGame, onContinue, onResume, onQuitToTitle, onApplySettings, canPause }
   */
  constructor(opts) {
    this.settings = opts.settings;
    this.audio = opts.audio;
    this.ui = opts.ui;
    this.saveManager = opts.saveManager || null;
    this.cb = opts.callbacks;
    this.mode = 'title';          // 'title' | 'playing' | 'paused'
    this.settingsReturnTo = 'title';

    this.titleEl = $('title-screen');
    this.pauseEl = $('pause-screen');
    this.settingsEl = $('settings-screen');

    $('btn-new-game').addEventListener('click', () => this.cb.onStartNewGame());
    $('btn-continue').addEventListener('click', () => this.cb.onContinue());
    $('btn-title-settings').addEventListener('click', () => this.openSettings('title'));
    $('btn-resume').addEventListener('click', () => this.resume());
    $('btn-pause-settings').addEventListener('click', () => this.openSettings('paused'));
    $('btn-save-quit').addEventListener('click', () => this.cb.onQuitToTitle());
    $('btn-settings-close').addEventListener('click', () => this.closeSettings());

    window.addEventListener('keydown', (e) => {
      if (e.code !== 'Escape') return;
      if (!this.settingsEl.classList.contains('hidden')) { this.closeSettings(); return; }
      if (this.mode === 'playing' && (!this.cb.canPause || this.cb.canPause())) this.pause();
      else if (this.mode === 'paused') this.resume();
    });

    this.buildSettings();
    this.refreshContinueButton();
    document.body.classList.add('in-title');
  }

  refreshContinueButton() {
    const hasSave = this.saveManager
      ? this.saveManager.hasSave()
      : !!(localStorage.getItem('catwalk_save_v2') || localStorage.getItem('catwalk_save_v1'));
    const btn = $('btn-continue');
    btn.disabled = !hasSave;
    btn.style.opacity = hasSave ? '' : '0.45';
    btn.style.cursor = hasSave ? '' : 'not-allowed';
  }

  /* ---------- Mode transitions ---------- */

  showTitle() {
    this.mode = 'title';
    document.body.classList.add('in-title');
    this.titleEl.classList.remove('hidden');
    this.pauseEl.classList.add('hidden');
    this.settingsEl.classList.add('hidden');
    this.titleEl.classList.remove('fade-out');
    this.refreshContinueButton();
  }

  startGame() {
    this.mode = 'playing';
    document.body.classList.remove('in-title');
    this.titleEl.classList.add('fade-out');
    this.pauseEl.classList.add('hidden');
    setTimeout(() => this.titleEl.classList.add('hidden'), 850);
  }

  pause() {
    if (this.mode !== 'playing') return;
    this.mode = 'paused';
    this.pauseEl.classList.remove('hidden');
  }

  resume() {
    if (this.mode !== 'paused') return;
    this.mode = 'playing';
    this.pauseEl.classList.add('hidden');
    this.settingsEl.classList.add('hidden');
  }

  get isPlaying() { return this.mode === 'playing'; }

  /** True while the world should be frozen (pause menu open). */
  isPausedLike() { return this.mode === 'paused'; }

  /* ---------- Settings ---------- */

  openSettings(returnTo) {
    this.settingsReturnTo = returnTo;
    if (returnTo === 'paused') this.pauseEl.classList.add('hidden');
    else this.titleEl.classList.add('fade-out');
    this.syncSettingsInputs();
    this.settingsEl.classList.remove('hidden');
  }

  closeSettings() {
    this.settingsEl.classList.add('hidden');
    if (this.settingsReturnTo === 'paused') this.pauseEl.classList.remove('hidden');
    else this.titleEl.classList.remove('fade-out');
  }

  syncSettingsInputs() {
    const v = this.settings.values;
    $('set-master').value = v.master;
    $('set-music').value = v.music;
    $('set-sfx').value = v.sfx;
    $('set-ambient').value = v.ambient;
    $('set-sensitivity').value = v.sensitivity;
    $('set-inverty').checked = v.invertY;
    $('set-quality').value = v.quality;
    if ($('set-assetset')) $('set-assetset').value = v.assetSet;
    $('set-hints').checked = v.hints;
    if ($('set-hudmode')) $('set-hudmode').value = v.hudMode;
    if ($('set-fov')) $('set-fov').value = v.fov;
    if ($('set-uiscale')) $('set-uiscale').value = v.uiScale;
    if ($('set-largetext')) $('set-largetext').checked = !!v.largeText;
    if ($('set-contrast')) $('set-contrast').checked = !!v.highContrast;
    if ($('set-reducemotion')) $('set-reducemotion').value = v.reduceMotion === true ? 'on' : v.reduceMotion === false ? 'off' : 'auto';
    if ($('set-grain')) $('set-grain').checked = !!v.grain;
    if ($('set-fringe')) $('set-fringe').checked = !!v.fringe;
    this.updateValueLabels();
  }

  updateValueLabels() {
    const v = this.settings.values;
    $('val-master').textContent = `${v.master}%`;
    $('val-music').textContent = `${v.music}%`;
    $('val-sfx').textContent = `${v.sfx}%`;
    $('val-ambient').textContent = `${v.ambient}%`;
    $('val-sensitivity').textContent = `${v.sensitivity}%`;
    if ($('val-fov')) $('val-fov').textContent = `${v.fov}°`;
    if ($('val-uiscale')) $('val-uiscale').textContent = `${v.uiScale}%`;
  }

  buildSettings() {
    const bind = (id, key, parse = Number) => {
      $(id).addEventListener('input', (e) => {
        const val = parse(e.target.value);
        this.settings.set(key, val);
        this.updateValueLabels();
        this.cb.onApplySettings();
      });
    };
    bind('set-master', 'master');
    bind('set-music', 'music');
    bind('set-sfx', 'sfx');
    bind('set-ambient', 'ambient');
    bind('set-sensitivity', 'sensitivity');
    $('set-inverty').addEventListener('change', (e) => { this.settings.set('invertY', e.target.checked); this.cb.onApplySettings(); });
    $('set-quality').addEventListener('change', (e) => { this.settings.set('quality', e.target.value); this.cb.onApplySettings(); });
    // The valley is built once per load, so a new asset set shows on the next one (§16 X.1).
    if ($('set-assetset')) $('set-assetset').addEventListener('change', (e) => {
      this.settings.set('assetSet', e.target.value);
      if ($('val-assetset')) $('val-assetset').textContent = 'next load';
    });
    $('set-hints').addEventListener('change', (e) => { this.settings.set('hints', e.target.checked); this.cb.onApplySettings(); });
    // Comfort & accessibility (U2.x) — rows are optional so older markup still boots.
    if ($('set-fov')) bind('set-fov', 'fov');
    if ($('set-uiscale')) bind('set-uiscale', 'uiScale');
    const check = (id, key) => {
      if ($(id)) $(id).addEventListener('change', (e) => { this.settings.set(key, e.target.checked); this.cb.onApplySettings(); });
    };
    check('set-largetext', 'largeText');
    check('set-contrast', 'highContrast');
    check('set-grain', 'grain');
    check('set-fringe', 'fringe');
    if ($('set-reducemotion')) {
      $('set-reducemotion').addEventListener('change', (e) => {
        const val = e.target.value;
        this.settings.set('reduceMotion', val === 'on' ? true : val === 'off' ? false : null);
        this.cb.onApplySettings();
      });
    }
    if ($('set-hudmode')) {
      $('set-hudmode').addEventListener('change', (e) => { this.settings.set('hudMode', e.target.value); this.cb.onApplySettings(); });
    }
    const btnExport = $('btn-export-save');
    const btnImport = $('btn-import-save');
    const importInput = $('import-save-file');
    if (btnExport) btnExport.addEventListener('click', () => {
      if (this.saveManager && this.saveManager.exportFile()) this.ui.showToast('Save exported as JSON.');
      else this.ui.showToast('No save to export yet.');
    });
    if (btnImport && importInput) btnImport.addEventListener('click', () => importInput.click());
    if (importInput) importInput.addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const data = this.saveManager ? await this.saveManager.importFile(file) : null;
      this.ui.showToast(data ? 'Save imported — reload to continue from it.' : 'That file was not a valid Michi-Neko save.');
      e.target.value = '';
    });
  }
}