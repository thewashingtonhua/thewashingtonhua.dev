import { Fragment } from "react"
import { ToolFrame, toolMetadata } from "@/components/toolbox/ToolFrame"

export const metadata = toolMetadata("Device Data")

const devices = [
  {
    category: "Laptop",
    items: [
      { name: "Macbook Pro (13 inch)", width: 2560, height: 1600, ppi: 227 },
      { name: "Macbook Pro (15 inch)", width: 2880, height: 1800, ppi: 220 },
      { name: "Macbook Pro (16 inch)", width: 3072, height: 1920, ppi: 226 },
    ],
  },
]

export default function DeviceDataPage() {
  return (
    <ToolFrame>
      <h1>Device Data</h1>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Resolution</th>
            <th>PPI</th>
          </tr>
        </thead>
        <tbody>
          {devices.map((group) => (
            <Fragment key={group.category}>
              <tr>
                <td className="category" colSpan={3}>{group.category}</td>
              </tr>
              {group.items.map((device) => (
                <tr key={device.name}>
                  <td>{device.name}</td>
                  <td>{device.width}×{device.height}</td>
                  <td>{device.ppi}</td>
                </tr>
              ))}
            </Fragment>
          ))}
        </tbody>
      </table>
    </ToolFrame>
  )
}
