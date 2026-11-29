import { ToolFrame, toolMetadata } from "@/components/toolbox/ToolFrame"

export const metadata = toolMetadata("Input Type")

const types = ["text", "password", "tel", "email", "file", "date", "datetime", "number", "url", "search", "range", "color"]

export default function Html5InputPage() {
  return (
    <ToolFrame id="tool-html5-input">
      <h1>Input</h1>
      {types.map((type) => (
        <div key={type}>
          <label htmlFor={type}>{type}</label>
          <input type={type} name={type} id={type} placeholder={type} />
        </div>
      ))}
    </ToolFrame>
  )
}
