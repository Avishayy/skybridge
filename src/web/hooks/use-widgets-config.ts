declare global {
  interface Window {
    skybridge?: {
      widgetsConfig?: unknown;
    };
  }
}

/**
 * Hook to access the widgets config injected by the server.
 *
 * The config is set on window.skybridge.widgetsConfig by the server
 * when rendering the widget HTML.
 *
 * @returns The widgets config object, or undefined if not set
 *
 * @example
 * ```typescript
 * // Use via generateHelpers for type safety:
 * const { useWidgetsConfig } = generateHelpers<AppType>();
 * const config = useWidgetsConfig();
 * // config is typed based on server's widgetsConfig
 * ```
 */
export function useWidgetsConfig<T = unknown>(): T {
  return (window.skybridge?.widgetsConfig as T) ?? ({} as T);
}
