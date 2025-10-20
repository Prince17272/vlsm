import type { VLSMResult } from "@/lib/vlsm-logic"

interface CalculationDetailsProps {
  results: VLSMResult[]
  baseIP: string
}

export default function CalculationDetails({ results, baseIP }: CalculationDetailsProps) {
  const ipToBinary = (ip: string): string => {
    return ip
      .split(".")
      .map((octet) => Number.parseInt(octet).toString(2).padStart(8, "0"))
      .join(".")
  }

  const subnetMaskToBits = (mask: string): number => {
    return (
      mask
        .split(".")
        .map((octet) => Number.parseInt(octet).toString(2))
        .join("")
        .split("1").length - 1
    )
  }

  return (
    <div className="mt-6 space-y-8 pt-6 border-t border-gray-200">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Base IP Analysis</h3>
        <div className="bg-gray-50 p-4 rounded-lg space-y-2 font-mono text-sm">
          <p>
            <span className="font-semibold text-gray-700">IP Address:</span> {baseIP}
          </p>
          <p>
            <span className="font-semibold text-gray-700">Binary:</span> {ipToBinary(baseIP)}
          </p>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Subnet Calculations</h3>
        <div className="space-y-6">
          {results.map((result, idx) => (
            <div key={idx} className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-3">{result.department}</h4>
              <div className="space-y-2 font-mono text-sm">
                <p>
                  <span className="font-semibold text-gray-700">Required IPs:</span> {result.requiredIPs}
                </p>
                <p>
                  <span className="font-semibold text-gray-700">Host Bits Needed:</span> {result.hostBits}
                </p>
                <p>
                  <span className="font-semibold text-gray-700">Subnet Mask:</span> {result.subnetMask}
                </p>
                <p>
                  <span className="font-semibold text-gray-700">Subnet Mask (Binary):</span>{" "}
                  {result.subnetMask
                    .split(".")
                    .map((octet) => Number.parseInt(octet).toString(2).padStart(8, "0"))
                    .join(".")}
                </p>
                <p>
                  <span className="font-semibold text-gray-700">Network IP:</span> {result.networkIP}
                </p>
                <p>
                  <span className="font-semibold text-gray-700">Broadcast IP:</span> {result.broadcastIP}
                </p>
                <p>
                  <span className="font-semibold text-gray-700">Usable IPs:</span> {result.usableIPs}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
        <h4 className="font-semibold text-gray-900 mb-2">VLSM Explanation</h4>
        <p className="text-sm text-gray-700 leading-relaxed">
          VLSM (Variable Length Subnet Masking) allows you to divide a network into subnets of different sizes. The
          departments are sorted by PC count (highest to lowest) to ensure efficient IP allocation. Each subnet is
          calculated to accommodate the required number of IPs with minimal waste, and subnets are allocated
          sequentially without overlap.
        </p>
      </div>
    </div>
  )
}
