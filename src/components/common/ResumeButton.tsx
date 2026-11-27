import { useState } from 'react';
import { Check, Download, FileText } from 'lucide-react';
import { profileData } from '@/data/profile';
import { Button } from './Button';

interface ResumeButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function ResumeButton({ variant = 'outline', size = 'md', className }: ResumeButtonProps) {
  const [downloaded, setDownloaded] = useState(false);

  const handleClick = () => {
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2400);
  };

  return (
    <Button
      href={profileData.resumePath}
      download={profileData.resumeFileName}
      variant={variant}
      size={size}
      onClick={handleClick}
      className={className}
    >
      {downloaded ? (
        <>
          <Check className="h-4 w-4 text-[var(--accent-green)]" aria-hidden="true" />
          <span>Resume Downloading</span>
        </>
      ) : (
        <>
          <Download className="h-4 w-4" aria-hidden="true" />
          <span>Download Resume</span>
          <FileText className="h-3.5 w-3.5 opacity-60 hidden sm:inline" aria-hidden="true" />
        </>
      )}
    </Button>
  );
}
