import { registerPlugin } from '@capacitor/core';
import type { TcpClientPlugin } from './definitions';

// here is some description, then i will create a new PR into 190 capacitor-tcp-client-android
const TcpClient = registerPlugin<TcpClientPlugin>('TcpClient', {
  web: () => import('./web').then(m => new m.TcpClientWeb()),
});

export * from './definitions';
export { TcpClient };
