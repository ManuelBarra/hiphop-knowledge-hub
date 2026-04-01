import { Howl } from 'howler'

/**
 * Audio engine for freestyle beats using Howler.js.
 * Singleton — only one beat plays at a time.
 *
 * Key design: each Howl play() returns a sound ID.
 * We track it to avoid creating duplicate playback instances.
 */
class AudioEngine {
  private howl: Howl | null = null
  private soundId: number | null = null
  private loadedUrl: string | null = null
  private _isLoading = false
  private _isPlaying = false
  private _volume = 0.8
  private previewTimer: ReturnType<typeof setTimeout> | null = null
  private previewFadeTimer: ReturnType<typeof setTimeout> | null = null
  private previewEndCallback: (() => void) | null = null

  get isLoading() { return this._isLoading }
  get isPlaying() { return this._isPlaying }
  get volume() { return this._volume }

  /**
   * Load a beat URL. Reuses if same URL is already loaded.
   */
  load(url: string): Promise<void> {
    // Already loaded — skip
    if (this.loadedUrl === url && this.howl) {
      return Promise.resolve()
    }

    this.destroy()

    return new Promise((resolve, reject) => {
      this._isLoading = true

      this.howl = new Howl({
        src: [url],
        html5: true,
        volume: this._volume,
        loop: true,
        preload: true,
        onload: () => {
          this._isLoading = false
          this.loadedUrl = url
          resolve()
        },
        onloaderror: (_id, err) => {
          this._isLoading = false
          this.loadedUrl = null
          console.error('[AudioEngine] load error:', err, url)
          reject(new Error(String(err)))
        },
        onplayerror: (_id) => {
          console.warn('[AudioEngine] play blocked — waiting for unlock')
          this.howl?.once('unlock', () => {
            if (this.soundId != null) {
              this.howl?.play(this.soundId)
            }
          })
        },
      })
    })
  }

  /**
   * Start playback. Call from a user-gesture context to satisfy autoplay policy.
   * Returns immediately if already playing.
   */
  play(): void {
    if (!this.howl) return
    if (this._isPlaying && this.soundId != null) return

    this.soundId = this.howl.play(this.soundId ?? undefined)
    this._isPlaying = true
  }

  pause(): void {
    if (!this.howl || this.soundId == null) return
    this.howl.pause(this.soundId)
    this._isPlaying = false
  }

  /**
   * Resume a paused beat (uses the tracked sound ID).
   */
  resume(): void {
    if (!this.howl || this.soundId == null) return
    this.howl.play(this.soundId)
    this._isPlaying = true
  }

  /**
   * Fade volume from current to target over duration ms.
   */
  fadeTo(targetVolume: number, duration = 800): void {
    if (!this.howl || this.soundId == null) return
    const current = this.howl.volume()
    this.howl.fade(current, targetVolume, duration, this.soundId)
  }

  setVolume(vol: number): void {
    this._volume = Math.max(0, Math.min(1, vol))
    if (this.howl) {
      if (this.soundId != null) {
        this.howl.volume(this._volume, this.soundId)
      } else {
        this.howl.volume(this._volume)
      }
    }
  }

  /**
   * Preview a beat: load, play for 15s, then fade out.
   * Clears any previous preview timer. Calls onEnded when auto-stop completes.
   */
  async preview(url: string, onEnded?: () => void): Promise<void> {
    this.clearPreviewTimer()
    this.previewEndCallback = onEnded ?? null
    await this.load(url)

    this.setVolume(this._volume)
    this.play()

    this.previewTimer = setTimeout(() => {
      this.previewTimer = null
      this.fadeTo(0, 500)
      this.previewFadeTimer = setTimeout(() => {
        this.previewFadeTimer = null
        this.pause()
        this.setVolume(this._volume) // restore volume for next play
        const cb = this.previewEndCallback
        this.previewEndCallback = null
        cb?.()
      }, 550)
    }, 15000)
  }

  /**
   * Cancel any pending preview fadeout (both timers).
   * Must be called before starting a session so the preview timer doesn't kill playback.
   */
  clearPreviewTimer(): void {
    if (this.previewTimer) {
      clearTimeout(this.previewTimer)
      this.previewTimer = null
    }
    if (this.previewFadeTimer) {
      clearTimeout(this.previewFadeTimer)
      this.previewFadeTimer = null
    }
    this.previewEndCallback = null
  }

  getDuration(): number {
    return this.howl?.duration() ?? 0
  }

  getSeek(): number {
    if (!this.howl || this.soundId == null) return 0
    const seek = this.howl.seek()
    return typeof seek === 'number' ? seek : 0
  }

  destroy(): void {
    this.clearPreviewTimer()
    if (this.howl) {
      this.howl.stop()
      this.howl.unload()
      this.howl = null
    }
    this.soundId = null
    this.loadedUrl = null
    this._isPlaying = false
    this._isLoading = false
  }
}

// Singleton
let instance: AudioEngine | null = null

export function getAudioEngine(): AudioEngine {
  if (!instance) {
    instance = new AudioEngine()
  }
  return instance
}

export function destroyAudioEngine(): void {
  instance?.destroy()
  instance = null
}
