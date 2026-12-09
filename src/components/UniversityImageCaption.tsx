import type { UniversityProfile } from '@/data/universityProfiles';

export default function UniversityImageCaption({ caption, credit, className = '' }: {
  caption: string;
  credit?: UniversityProfile['imageCredit'];
  className?: string;
}) {
  return (
    <p className={className}>
      {caption}
      {credit && <>{' · Photo: '}<a href={credit.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">{credit.author}</a>{' · '}<a href={credit.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">CC BY-SA 3.0</a>{' · displayed with responsive cropping'}</>}
    </p>
  );
}
