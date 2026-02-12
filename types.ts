export {};

declare global {
  interface Window {
    UnicornStudio?: {
      init: () => void;
      isInitialized: boolean;
    };
  }
}

export interface NavItem {
  label: string;
  href: string;
}
