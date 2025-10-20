import type { VLSMResult } from "@/lib/vlsm-logic"

interface ResultsTableProps {
  results: VLSMResult[]
}

export default function ResultsTable({ results }: ResultsTableProps) {
  return (
    <div className="overflow-x-auto border border-gray-200 rounded-lg">
      <table className="w-full">
        <thead className="bg-blue-50 border-b border-gray-200">
          <tr>
            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Department</th>
            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Subnet Mask</th>
            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Network IP</th>
            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">1st Valid IP</th>
            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Last Valid IP</th>
            <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Broadcast IP</th>
          </tr>
        </thead>
        <tbody>
          {results.map((result, idx) => (
            <tr key={idx} className={idx % 2 === 0 ? "bg-white hover:bg-blue-50" : "bg-gray-50 hover:bg-blue-50"}>
              <td className="px-4 py-3 text-sm text-gray-900 font-medium">{result.department}</td>
              <td className="px-4 py-3 text-sm text-gray-700 font-mono">{result.subnetMask}</td>
              <td className="px-4 py-3 text-sm text-gray-700 font-mono">{result.networkIP}</td>
              <td className="px-4 py-3 text-sm text-gray-700 font-mono">{result.firstValidIP}</td>
              <td className="px-4 py-3 text-sm text-gray-700 font-mono">{result.lastValidIP}</td>
              <td className="px-4 py-3 text-sm text-gray-700 font-mono">{result.broadcastIP}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
