import type { ComponentProps } from 'react';
import Button from './ui/Button';
import { AppleIcon, PlayIcon } from './StoreIcons';
import type { Platform } from '../lib/platform';

// The app is only sold in Uruguay. Without the country, Apple opens the US store and shows "not found".
const APP_STORE_HREF = 'https://apps.apple.com/uy/app/id6796116424';
const PLAY_STORE_HREF = 'https://play.google.com/store/apps/details?id=app.futs';

interface StoreButtonsProps {
  variant?: ComponentProps<typeof Button>['variant'];
  className?: string;
  /** On a phone, shows only that phone's store. */
  platform?: Platform;
}

export default function StoreButtons({ variant, className = '', platform = 'desktop' }: StoreButtonsProps) {
  return (
    <div className={`flex w-full flex-col gap-3 sm:w-auto sm:flex-row ${className}`}>
      {platform !== 'android' && (
        <Button href={APP_STORE_HREF} variant={variant} target="_blank" rel="noopener noreferrer">
          <AppleIcon className="h-5 w-5" />
          Descargar para iOS
        </Button>
      )}
      {platform !== 'ios' && (
        <Button href={PLAY_STORE_HREF} variant={variant} target="_blank" rel="noopener noreferrer">
          <PlayIcon className="h-5 w-5" />
          Descargar para Android
        </Button>
      )}
    </div>
  );
}
