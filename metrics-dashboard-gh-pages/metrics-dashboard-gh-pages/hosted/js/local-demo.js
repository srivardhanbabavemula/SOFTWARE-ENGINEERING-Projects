"use strict";

// Only the dashboard's small adapter surface is needed for an isolated browser demo.
window.PUBNUB = () => ({
    history: () => {},
    subscribe: () => {},
    publish: () => {},
});
Object.assign(window.PUBNUB, {
    db: {
        get: (key) => localStorage.getItem(key),
        set: (key, value) => localStorage.setItem(key, value),
    },
    each: (data, visit) => Object.entries(data).forEach(([key, value]) => visit(key, value)),
    $: (id) => document.getElementById(id),
    css: (node, styles) => Object.assign(node.style, styles),
    attr(node, key, value) {
        if (value === undefined) return node.getAttribute(key);
        node.setAttribute(key, String(value));
    },
    bind: (events, node, callback) => events.split(",").forEach((event) => node.addEventListener(event, callback)),
});
window.sounds = {play: () => {}};
