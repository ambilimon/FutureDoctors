import UniversityImageCaption from './UniversityImageCaption';
import { ArrowRight, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { formatFee, type UniversityProfile } from '@/data/universityProfiles';

export default function UniversityProfileCard({ profile, viewMode = 'grid' }: {
  profile: UniversityProfile;
  viewMode?: 'grid' | 'list';
}) {
  return (
    <article className={`group overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition-shadow hover:shadow-md ${viewMode === 'list' ? 'md:flex' : 'flex h-full flex-col'}`}>
      <div className={viewMode === 'list' ? 'md:w-1/3 md:shrink-0' : ''}>
      <Link to={`/university-details/${profile.id}`} className="block overflow-hidden" tabIndex={-1} aria-hidden="true">
        <img src={profile.image} alt={profile.imageCaption} loading="lazy" className="aspect-[16/9] w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105 motion-reduce:transition-none" />
      </Link>
      {profile.country !== 'Bulgaria' && <UniversityImageCaption caption={profile.imageCaption} credit={profile.imageCredit} className="border-b border-gray-100 px-4 py-2 text-[10px] leading-relaxed text-gray-500" />}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-blue-700">{profile.programme}</p>
        <h3 className="mb-2 text-lg font-semibold leading-snug text-gray-900"><Link to={`/university-details/${profile.id}`} className="hover:text-blue-700">{profile.name}</Link></h3>
        <p className="mb-5 flex items-center gap-1.5 text-sm text-gray-500"><MapPin size={14} aria-hidden="true" />{profile.city}, {profile.country}</p>
        <div className="mt-auto border-t border-gray-100 pt-4">
          <p className="text-xs text-gray-500">First year · {profile.inclusion.toLowerCase()}</p>
          <p className="mt-1 text-xl font-semibold text-blue-700">{formatFee(profile.firstYear.amount, profile.firstYear.currency)}</p>
          <Button asChild variant="outline" className="mt-4 w-full border-blue-200 text-blue-700"><Link to={`/university-details/${profile.id}`}>Explore University <ArrowRight aria-hidden="true" /></Link></Button>
        </div>
      </div>
    </article>
  );
}
