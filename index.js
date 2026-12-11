/**
 * Host half of dsh-deepseek-web-chat.
 *
 * The feature is implemented entirely in the Client half (`client.js`): it adds
 * a left-sidebar entry and a main panel that embeds https://chat.deepseek.com/
 * through the desktop webview bridge. This host entry only satisfies the
 * bundle contract; it intentionally registers nothing.
 */
export function apply() {}
