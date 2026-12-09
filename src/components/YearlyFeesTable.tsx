import { formatFee, formatInr, type YearlyFeeRow } from '@/data/universityProfiles';

export default function YearlyFeesTable({ name, rows }: { name: string; rows: YearlyFeeRow[] }) {
  return (
    <>
    <p className="border-b border-blue-100 bg-blue-50/60 px-4 py-3 text-xs text-blue-800 md:hidden">Swipe the table to see known extras and subtotals →</p>
    <div className="max-w-full overflow-x-auto" role="region" aria-label={`${name} yearly fee table, scroll horizontally for all columns`} tabIndex={0}>
      <table className="w-full min-w-[620px] text-left text-sm">
        <caption className="sr-only">{name}: six annual college fees, known extras and known subtotals. INR estimates use the supplied sheet’s rates.</caption>
        <thead className="bg-blue-50 text-blue-900"><tr>
          <th scope="col" className="p-4 font-medium">Study year</th>
          <th scope="col" className="p-4 text-right font-medium">College fees</th>
          <th scope="col" className="p-4 text-right font-medium">Known extras</th>
          <th scope="col" className="p-4 text-right font-medium">Known subtotal</th>
        </tr></thead>
        <tbody>{rows.map(row => (
          <tr key={row.label} className="border-t border-gray-100 align-top">
            <th scope="row" className="max-w-[220px] p-4 text-sm font-normal text-gray-600"><span className="font-medium text-gray-900">{row.label}</span><span className="mt-2 block text-xs leading-relaxed">{row.knownExtrasNote}</span></th>
            <td className="whitespace-nowrap p-4 text-right"><span className="block font-semibold text-gray-900">{formatFee(row.amount, row.currency)}</span><span className="mt-1 block text-xs text-gray-500">≈ {formatInr(row.inr)}</span></td>
            <td className="whitespace-nowrap p-4 text-right"><span className="block text-gray-900">{formatFee(row.knownExtras, row.currency)}</span><span className="mt-1 block text-xs text-gray-500">≈ {formatInr(row.knownExtras * 80)}</span></td>
            <td className="whitespace-nowrap p-4 text-right"><span className="block font-semibold text-blue-800">{formatFee(row.amount + row.knownExtras, row.currency)}</span><span className="mt-1 block text-xs text-gray-500">≈ {formatInr(row.inr + row.knownExtras * 80)}</span></td>
          </tr>
        ))}</tbody>
      </table>
    </div>
    </>
  );
}
