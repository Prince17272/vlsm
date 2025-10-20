// VLSM Calculation Logic
// This module handles all VLSM subnet calculations

export interface VLSMResult {
  department: string
  requiredIPs: number
  hostBits: number
  subnetMask: string
  networkIP: string
  firstValidIP: string
  lastValidIP: string
  broadcastIP: string
  usableIPs: number
}

interface Department {
  id: string
  name: string
  pcCount: number
}

/**
 * Convert IP address string to 32-bit number
 */
function ipToNumber(ip: string): number {
  const parts = ip.split(".")
  return (
    (Number.parseInt(parts[0]) << 24) +
    (Number.parseInt(parts[1]) << 16) +
    (Number.parseInt(parts[2]) << 8) +
    Number.parseInt(parts[3])
  )
}

/**
 * Convert 32-bit number to IP address string
 */
function numberToIP(num: number): string {
  return [(num >>> 24) & 0xff, (num >>> 16) & 0xff, (num >>> 8) & 0xff, num & 0xff].join(".")
}

/**
 * Calculate required host bits for a given number of IPs
 */
function calculateHostBits(pcCount: number): number {
  // Add 2 for network and broadcast addresses
  const requiredIPs = pcCount + 2
  return Math.ceil(Math.log2(requiredIPs))
}

/**
 * Create subnet mask from prefix length
 */
function createSubnetMask(prefixLength: number): string {
  const mask = (0xffffffff << (32 - prefixLength)) >>> 0
  return numberToIP(mask)
}

/**
 * Validate IP address format
 */
function validateIP(ip: string): boolean {
  const parts = ip.split(".")
  if (parts.length !== 4) return false
  return parts.every((part) => {
    const num = Number.parseInt(part)
    return !isNaN(num) && num >= 0 && num <= 255
  })
}

/**
 * Main VLSM calculation function
 */
export function calculateVLSM(baseIP: string, departments: Department[]): VLSMResult[] {
  // Validate base IP
  if (!validateIP(baseIP)) {
    throw new Error("Invalid base IP address format")
  }

  // Sort departments by PC count (highest to lowest)
  const sortedDepts = [...departments].sort((a, b) => b.pcCount - a.pcCount)

  const results: VLSMResult[] = []
  let currentIP = ipToNumber(baseIP)

  for (const dept of sortedDepts) {
    // Calculate host bits needed
    const hostBits = calculateHostBits(dept.pcCount)
    const prefixLength = 32 - hostBits

    // Create subnet mask
    const subnetMask = createSubnetMask(prefixLength)

    // Calculate network address (ensure it's aligned)
    const networkIP = currentIP
    const networkIPStr = numberToIP(networkIP)

    // Calculate broadcast address
    const hostMask = (1 << hostBits) - 1
    const broadcastIP = networkIP + hostMask
    const broadcastIPStr = numberToIP(broadcastIP)

    // Calculate first and last valid IPs
    const firstValidIP = networkIP + 1
    const lastValidIP = broadcastIP - 1
    const firstValidIPStr = numberToIP(firstValidIP)
    const lastValidIPStr = numberToIP(lastValidIP)

    // Calculate usable IPs
    const usableIPs = (1 << hostBits) - 2

    results.push({
      department: dept.name,
      requiredIPs: dept.pcCount,
      hostBits,
      subnetMask,
      networkIP: networkIPStr,
      firstValidIP: firstValidIPStr,
      lastValidIP: lastValidIPStr,
      broadcastIP: broadcastIPStr,
      usableIPs,
    })

    // Move to next subnet (after broadcast address)
    currentIP = broadcastIP + 1
  }

  return results
}
