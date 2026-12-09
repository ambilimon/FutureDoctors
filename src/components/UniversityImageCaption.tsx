import type { UniversityProfile } from '@/data/universityProfiles';

const licenseName = (url: string) => {
  if (url.includes('/publicdomain/zero/')) return 'CC0 1.0';
  if (url.includes('/by-sa/4.0')) return 'CC BY-SA 4.0';
  if (url.includes('/by-sa/3.0')) return 'CC BY-SA 3.0';
  return 'license';
};

export default function UniversityImageCaption({ caption, credit, className = '' }: {
  caption: string;
  credit?: UniversityProfile['imageCredit'];
  className?: string;
}) {
  return (
    <p className={className}>
      {caption}
      {credit && <>{' · Image: '}<a href={credit.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">{credit.author}</a>{credit.licenseUrl && <>{' · '}<a href={credit.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">{licenseName(credit.licenseUrl)}</a></>}{credit.changes ? ` · ${credit.changes}` : ''}{' · displayed with responsive cropping'}</>}
    </p>
  );
}
