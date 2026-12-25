/**
 * Copyright (c) Microsoft Corporation.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import type * as playwright from 'playwright';

export type ToolCapability = 'core' | 'core-tabs' | 'core-install' | 'vision' | 'pdf';

export type Config = {
  /**
   * The browser to use.
   */
  browser?: {
    /**
     * The type of browser to use.
     */
    browserName?: 'chromium' | 'firefox' | 'webkit';

    /**
     * Keep the browser profile in memory, do not save it to disk.
     */
    isolated?: boolean;

    /**
     * Path to a user data directory for browser profile persistence.
     * Temporary directory is created by default.
     */
    userDataDir?: string;

    /**
     * Launch options passed to
     * @see https://playwright.dev/docs/api/class-browsertype#browser-type-launch-persistent-context
     *
     * This is useful for settings options like `channel`, `headless`, `executablePath`, etc.
     */
    launchOptions?: playwright.LaunchOptions;

    /**
     * Context options for the browser context.
     *
     * This is useful for settings options like `viewport`.
     */
    contextOptions?: playwright.BrowserContextOptions;

    /**
     * Chrome DevTools Protocol endpoint to connect to an existing browser instance in case of Chromium family browsers.
     */
    cdpEndpoint?: string;

    /**
     * Remote endpoint to connect to an existing Playwright server.
     */
    remoteEndpoint?: string;
  },

  server?: {
    /**
     * The port to listen on for SSE or MCP transport.
     */
    port?: number;

    /**
     * The host to bind the server to. Default is localhost. Use 0.0.0.0 to bind to all interfaces.
     */
    host?: string;
  },

  /**
   * List of enabled tool capabilities. Possible values:
   *   - 'core': Core browser automation features.
   *   - 'pdf': PDF generation and manipulation.
   *   - 'vision': Coordinate-based interactions.
   */
  capabilities?: ToolCapability[];

  /**
   * Whether to save the Playwright session into the output directory.
   */
  saveSession?: boolean;

  /**
   * Whether to save the Playwright trace of the session into the output directory.
   */
  saveTrace?: boolean;

  /**
   * The directory to save output files.
   */
  outputDir?: string;

  /**
   * The directory to save all screenshots and videos with session-specific subdirectories.
   * When set, all artifacts will be saved to {artifactDir}/{sessionId}/ with tool call logs.
   */
  artifactDir?: string;

  network?: {
    /**
     * List of origins to allow the browser to request. Default is to allow all. Origins matching both `allowedOrigins` and `blockedOrigins` will be blocked.
     */
    allowedOrigins?: string[];

    /**
     * List of origins to block the browser to request. Origins matching both `allowedOrigins` and `blockedOrigins` will be blocked.
     */
    blockedOrigins?: string[];
  };

  /**
   * Whether to send image responses to the client. Can be "allow", "omit", or "auto". Defaults to "auto", which sends images if the client can display them.
   */
  imageResponses?: 'allow' | 'omit';

  /**
   * Whether to include page snapshots automatically after interactive operations like clicks.
   * When disabled, tools will run without generating snapshots unless explicitly requested.
   * Default is true for backward compatibility.
   */
  includeSnapshots?: boolean;

  /**
   * Maximum number of tokens allowed in page snapshots before truncation.
   * When a snapshot exceeds this limit, it will be truncated with a helpful message.
   * Use 0 to disable truncation. Default is 10000.
   */
  maxSnapshotTokens?: number;

  /**
   * Enable differential snapshots that only show changes since the last snapshot.
   * When enabled, tools will show page changes instead of full snapshots.
   * Default is false.
   */
  differentialSnapshots?: boolean;

  /**
   * Type of differential analysis when differential snapshots are enabled.
   * - 'semantic': React-style reconciliation with actionable elements
   * - 'simple': Basic text diff comparison  
   * - 'both': Show both methods for comparison
   * Default is 'semantic'.
   */
  differentialMode?: 'semantic' | 'simple' | 'both';

  /**
   * File path to write browser console output to. When specified, all console
   * messages from browser pages will be written to this file in real-time.
   * Useful for debugging and monitoring browser activity.
   */
  consoleOutputFile?: string;

  /**
   * Close the browser after this many milliseconds of tool inactivity to
   * release chromium's memory when a session goes idle. Any MCP tool call
   * resets the timer; a subsequent call after expiry transparently
   * re-launches the browser (small latency cost).
   *
   * Default is 600000 (10 minutes). Set to 0 to disable and keep the browser
   * alive for the full lifetime of the session (prior behavior; useful if
   * launch latency matters more than memory).
   */
  browserIdleCloseMs?: number;
};
