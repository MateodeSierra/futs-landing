import Button from './ui/Button';
import { AppleIcon, PlayIcon } from './StoreIcons';

const APP_STORE_HREF = 'https://apps.apple.com/app/id6796116424';
const PLAY_STORE_HREF = 'https://play.google.com/store/apps/details?id=app.futs';

export default function StoreButtons({ variant, className = '' }: { variant?: 'primary' | 'dark'; className?: string }) {
  return (
    <div className={`flex w-full flex-col gap-3 sm:w-auto sm:flex-row ${className}`}>
      <Button href={APP_STORE_HREF} variant={variant} target="_blank" rel="noopener noreferrer">
        <AppleIcon className="h-5 w-5" />
        Descargar para iOS
      </Button>
      <Button href={PLAY_STORE_HREF} variant={variant} target="_blank" rel="noopener noreferrer">
        <PlayIcon className="h-5 w-5" />
        Descargar para Android
      </Button>
    </div>
  );
}
