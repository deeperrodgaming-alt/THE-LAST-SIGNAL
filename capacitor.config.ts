import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.lastsignal.game',
  appName: 'THE LAST SIGNAL',
  webDir: 'www',
  bundledWebRuntime: false,
  android: { backgroundColor: '#05070b' },
  ios: { contentInset: 'automatic' }
};

export default config;
