import type { TOnDestroyCallback } from '../types/TOnDestroyCallback'
import type { TOnInitCallback } from '../types/TOnInitCallback'

/** Constructor arguments for the Elementor `HeaderApp` wrapper. */
export interface IHeaderAppArgs {
  autoInit?: boolean
  /** Callback to run before the header is initialized. */
  callbackBefore?: () => Promise<void> | void
  /** Callback to run after the header is initialized. */
  callbackAfter?: () => Promise<void> | void
  /**
   * Registers the Elementor editor container handler with the app's editor callbacks; the call
   * behind `loadElementorEditorHandler()`. Passed by the plugin's boot, so the root entry never
   * bundles editor code. Without it, `loadElementorEditorHandler()` does nothing.
   */
  attachEditorHandler?: (onInit: TOnInitCallback, onDestroy: TOnDestroyCallback) => void
}
