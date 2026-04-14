/// <reference types="@raycast/api">

/* 🚧 🚧 🚧
 * This file is auto-generated from the extension's manifest.
 * Do not modify manually. Instead, update the `package.json` file.
 * 🚧 🚧 🚧 */

/* eslint-disable @typescript-eslint/ban-types */

type ExtensionPreferences = {
  /** API Endpoint - Hermes API server URL. Use http://127.0.0.1:8642 for local, or your remote URL for external access. */
  "endpoint": string,
  /** API Token - Find in API_SERVER_KEY environment variable or ~/.hermes/config.yaml */
  "token": string,
  /** Model Name - Model identifier for API requests */
  "modelName": string
}

/** Preferences accessible in all the extension's commands */
declare type Preferences = ExtensionPreferences

declare namespace Preferences {
  /** Preferences accessible in the `ask` command */
  export type Ask = ExtensionPreferences & {}
  /** Preferences accessible in the `chat` command */
  export type Chat = ExtensionPreferences & {}
  /** Preferences accessible in the `clipboard` command */
  export type Clipboard = ExtensionPreferences & {}
  /** Preferences accessible in the `selected-text` command */
  export type SelectedText = ExtensionPreferences & {}
  /** Preferences accessible in the `status` command */
  export type Status = ExtensionPreferences & {}
  /** Preferences accessible in the `open-webchat` command */
  export type OpenWebchat = ExtensionPreferences & {}
}

declare namespace Arguments {
  /** Arguments passed to the `ask` command */
  export type Ask = {
  /** Ask anything... */
  "question": string
}
  /** Arguments passed to the `chat` command */
  export type Chat = {}
  /** Arguments passed to the `clipboard` command */
  export type Clipboard = {}
  /** Arguments passed to the `selected-text` command */
  export type SelectedText = {}
  /** Arguments passed to the `status` command */
  export type Status = {}
  /** Arguments passed to the `open-webchat` command */
  export type OpenWebchat = {}
}

