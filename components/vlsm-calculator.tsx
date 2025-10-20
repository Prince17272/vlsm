"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ChevronDown, ChevronUp, Download, Plus, Trash2 } from "lucide-react"
import { calculateVLSM, type VLSMResult } from "@/lib/vlsm-logic"
import ResultsTable from "./results-table"
import CalculationDetails from "./calculation-details"

interface Department {
  id: string
  name: string
  pcCount: number
}

export default function VLSMCalculator() {
  const [baseIP, setBaseIP] = useState("192.168.10.0")
  const [departments, setDepartments] = useState<Department[]>([
    { id: "1", name: "Telesales", pcCount: 60 },
    { id: "2", name: "Operation", pcCount: 12 },
    { id: "3", name: "Mapping", pcCount: 9 },
    { id: "4", name: "Customer Service", pcCount: 13 },
    { id: "5", name: "HR/Admin", pcCount: 7 },
  ])
  const [results, setResults] = useState<VLSMResult[] | null>(null)
  const [showDetails, setShowDetails] = useState(false)
  const [error, setError] = useState("")

  const addDepartment = () => {
    const newId = Math.max(...departments.map((d) => Number.parseInt(d.id)), 0) + 1
    setDepartments([...departments, { id: newId.toString(), name: "", pcCount: 0 }])
  }

  const removeDepartment = (id: string) => {
    setDepartments(departments.filter((d) => d.id !== id))
  }

  const updateDepartment = (id: string, field: "name" | "pcCount", value: string | number) => {
    setDepartments(
      departments.map((d) =>
        d.id === id ? { ...d, [field]: field === "pcCount" ? Number.parseInt(value as string) || 0 : value } : d,
      ),
    )
  }

  const handleGenerateSubnets = () => {
    setError("")
    try {
      // Validate inputs
      if (!baseIP.trim()) {
        setError("Please enter a base IP address")
        return
      }

      if (departments.length === 0) {
        setError("Please add at least one department")
        return
      }

      if (departments.some((d) => !d.name.trim() || d.pcCount <= 0)) {
        setError("All departments must have a name and PC count greater than 0")
        return
      }

      const calculatedResults = calculateVLSM(baseIP, departments)
      setResults(calculatedResults)
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred during calculation")
    }
  }

  const handleExportExcel = () => {
    if (!results) return

    // Create CSV content
    const headers = ["Department", "Subnet Mask", "Network IP", "1st Valid IP", "Last Valid IP", "Broadcast IP"]
    const rows = results.map((r) => [
      r.department,
      r.subnetMask,
      r.networkIP,
      r.firstValidIP,
      r.lastValidIP,
      r.broadcastIP,
    ])

    const csvContent = [headers.join(","), ...rows.map((row) => row.map((cell) => `"${cell}"`).join(","))].join("\n")

    // Create blob and download
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
    const link = document.createElement("a")
    const url = URL.createObjectURL(blob)
    link.setAttribute("href", url)
    link.setAttribute("download", "vlsm-subnets.csv")
    link.style.visibility = "hidden"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className="space-y-6">
      {/* Input Section */}
      <Card className="p-6 bg-white">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Configuration</h2>

        {/* Base IP Input */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">Base IP Address</label>
          <Input
            type="text"
            placeholder="e.g., 192.168.10.0"
            value={baseIP}
            onChange={(e) => setBaseIP(e.target.value)}
            className="max-w-xs"
          />
        </div>

        {/* Departments Table */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <label className="block text-sm font-medium text-gray-700">Departments</label>
            <Button onClick={addDepartment} variant="outline" size="sm" className="gap-2 bg-transparent">
              <Plus className="w-4 h-4" />
              Add Department
            </Button>
          </div>

          <div className="overflow-x-auto border border-gray-200 rounded-lg">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Department Name</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">PC/IP Count</th>
                  <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">Action</th>
                </tr>
              </thead>
              <tbody>
                {departments.map((dept, idx) => (
                  <tr key={dept.id} className={idx % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                    <td className="px-4 py-3">
                      <Input
                        type="text"
                        placeholder="Department name"
                        value={dept.name}
                        onChange={(e) => updateDepartment(dept.id, "name", e.target.value)}
                        className="w-full"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <Input
                        type="number"
                        placeholder="0"
                        value={dept.pcCount || ""}
                        onChange={(e) => updateDepartment(dept.id, "pcCount", e.target.value)}
                        className="w-full"
                        min="0"
                      />
                    </td>
                    <td className="px-4 py-3 text-center">
                      <Button
                        onClick={() => removeDepartment(dept.id)}
                        variant="ghost"
                        size="sm"
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">{error}</div>
        )}

        {/* Generate Button */}
        <Button onClick={handleGenerateSubnets} className="w-full bg-blue-600 hover:bg-blue-700 text-white" size="lg">
          Generate Subnet Table
        </Button>
      </Card>

      {/* Results Section */}
      {results && (
        <>
          <Card className="p-6 bg-white">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900">Subnet Results</h2>
              <Button onClick={handleExportExcel} variant="outline" className="gap-2 bg-transparent">
                <Download className="w-4 h-4" />
                Download as Excel
              </Button>
            </div>
            <ResultsTable results={results} />
          </Card>

          {/* Calculation Details */}
          <Card className="p-6 bg-white">
            <button
              onClick={() => setShowDetails(!showDetails)}
              className="w-full flex items-center justify-between hover:bg-gray-50 p-2 rounded-lg transition-colors"
            >
              <h2 className="text-xl font-semibold text-gray-900">Show Calculation Details</h2>
              {showDetails ? (
                <ChevronUp className="w-5 h-5 text-gray-600" />
              ) : (
                <ChevronDown className="w-5 h-5 text-gray-600" />
              )}
            </button>
            {showDetails && <CalculationDetails results={results} baseIP={baseIP} />}
          </Card>
        </>
      )}
    </div>
  )
}
