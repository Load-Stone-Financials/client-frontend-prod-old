// Product switches read at build time. The VFD wallet is not live yet, so
// wallet-only screens and the transaction-PIN signup step stay hidden
// unless VITE_ENABLE_WALLET=true.
export const WALLET_ENABLED = import.meta.env.VITE_ENABLE_WALLET === "true";
