import React, { useState, type ComponentType } from 'react'
import {
  Button, Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger,
  Input, Label, RadioGroup, RadioGroupItem, SelectableCard, Slider, Switch,
  type ButtonSize, type ButtonVariant,
} from '@nuvora/components'

function ButtonExample() {
  const [variant, setVariant] = useState<ButtonVariant>('primary')
  const [size, setSize] = useState<ButtonSize>('md')
  const [disabled, setDisabled] = useState(false)
  const [clicks, setClicks] = useState(0)

  return (
    <>
      <div className="demo-controls">
        <div className="demo-control">
          <label htmlFor="button-variant">Variant</label>
          <select id="button-variant" value={variant} onChange={(event) => setVariant(event.target.value as ButtonVariant)}>
            <option value="primary">Primary</option>
            <option value="secondary">Secondary</option>
            <option value="ghost">Ghost</option>
          </select>
        </div>
        <div className="demo-control">
          <label htmlFor="button-size">Size</label>
          <select id="button-size" value={size} onChange={(event) => setSize(event.target.value as ButtonSize)}>
            <option value="sm">Small</option>
            <option value="md">Medium</option>
          </select>
        </div>
        <label className="demo-inline">
          <input type="checkbox" checked={disabled} onChange={(event) => setDisabled(event.target.checked)} /> Disabled
        </label>
      </div>
      <div className="demo-action">
        <Button variant={variant} size={size} disabled={disabled} onClick={() => setClicks(clicks + 1)}>Save changes</Button>
        <output aria-live="polite">Activations: {clicks}</output>
      </div>
    </>
  )
}

function InputExample() {
  return (
    <div className="demo-field">
      <Label htmlFor="demo-width">Width in inches</Label>
      <Input id="demo-width" type="number" min={24} max={96} defaultValue={60} />
    </div>
  )
}

function LabelExample() {
  return (
    <div className="demo-field">
      <Label htmlFor="demo-email">Email address</Label>
      <Input id="demo-email" type="email" placeholder="name@example.com" />
    </div>
  )
}

function RadioExample() {
  const [mode, setMode] = useState('standard')
  return (
    <>
      <RadioGroup aria-label="Size mode" value={mode} onValueChange={setMode}>
        <RadioGroupItem value="standard">Standard</RadioGroupItem>
        <RadioGroupItem value="custom">Custom</RadioGroupItem>
      </RadioGroup>
      <output className="demo-value">Selected: {mode}</output>
    </>
  )
}

function CardExample() {
  return (
    <RadioGroup aria-label="Mattress size" defaultValue="queen">
      <SelectableCard value="queen"><strong>Queen</strong><span>60 × 78 inches</span></SelectableCard>
      <SelectableCard value="king"><strong>King</strong><span>72 × 78 inches</span></SelectableCard>
    </RadioGroup>
  )
}

function SliderExample() {
  const [value, setValue] = useState(2)
  return (
    <>
      <Slider label="Firmness" min={1} max={3} value={value} onValueChange={setValue} />
      <output className="demo-value">Firmness: {value}</output>
    </>
  )
}

function SwitchExample() {
  return (
    <div className="demo-action">
      <Label htmlFor="demo-pillows">Add pillows</Label>
      <Switch id="demo-pillows" />
    </div>
  )
}

function DialogExample() {
  return (
    <Dialog>
      <DialogTrigger asChild><Button>Material details</Button></DialogTrigger>
      <DialogContent>
        <DialogTitle>Material specifications</DialogTitle>
        <DialogDescription>Natural cotton shell.</DialogDescription>
        <DialogClose asChild><Button variant="ghost">Close</Button></DialogClose>
      </DialogContent>
    </Dialog>
  )
}

export interface Example {
  id: string
  title: string
  description: string
  render: ComponentType
  code: string
}

export const examples: Example[] = [
  { id: 'button', title: 'Button', description: 'Try the three variants, two sizes, and disabled state.', render: ButtonExample,
    code: "import { Button } from '@nuvora/components/button'\n\n<Button variant=\"primary\" size=\"md\">\n  Save changes\n</Button>" },
  { id: 'input', title: 'Input', description: 'Enter a number or click the label to focus the field.', render: InputExample,
    code: "import { Input, Label } from '@nuvora/components'\n\n<Label htmlFor=\"width\">Width in inches</Label>\n<Input id=\"width\" type=\"number\" min={24} max={96}\n  defaultValue={60} />" },
  { id: 'label', title: 'Label', description: 'Connect the label to an input with matching identifiers.', render: LabelExample,
    code: "import { Input, Label } from '@nuvora/components'\n\n<Label htmlFor=\"email\">Email address</Label>\n<Input id=\"email\" type=\"email\" />" },
  { id: 'radio-group', title: 'Radio Group', description: 'Select one option with a click or the arrow keys.', render: RadioExample,
    code: "import { RadioGroup, RadioGroupItem } from '@nuvora/components/radio-group'\n\n<RadioGroup aria-label=\"Size mode\" defaultValue=\"standard\">\n  <RadioGroupItem value=\"standard\">Standard</RadioGroupItem>\n  <RadioGroupItem value=\"custom\">Custom</RadioGroupItem>\n</RadioGroup>" },
  { id: 'selectable-card', title: 'Selectable Card', description: 'Use cards as mutually exclusive options in a radio group.', render: CardExample,
    code: "import { RadioGroup, SelectableCard } from '@nuvora/components'\n\n<RadioGroup aria-label=\"Mattress size\" defaultValue=\"queen\">\n  <SelectableCard value=\"queen\">Queen</SelectableCard>\n  <SelectableCard value=\"king\">King</SelectableCard>\n</RadioGroup>" },
  { id: 'slider', title: 'Slider', description: 'Choose a firmness level with the pointer or arrow keys.', render: SliderExample,
    code: "import { Slider } from '@nuvora/components/slider'\n\n<Slider label=\"Firmness\" min={1} max={3} defaultValue={2} />" },
  { id: 'switch', title: 'Switch', description: 'Toggle an optional add-on with keyboard or pointer.', render: SwitchExample,
    code: "import { Label, Switch } from '@nuvora/components'\n\n<Label htmlFor=\"pillows\">Add pillows</Label>\n<Switch id=\"pillows\" />" },
  { id: 'dialog', title: 'Dialog', description: 'Open the dialog and press Escape to return to the trigger.', render: DialogExample,
    code: "import { Button, Dialog, DialogTrigger, DialogContent, DialogTitle,\n  DialogDescription, DialogClose } from '@nuvora/components'\n\n<Dialog>\n  <DialogTrigger asChild><Button>Material details</Button></DialogTrigger>\n  <DialogContent>\n    <DialogTitle>Material specifications</DialogTitle>\n    <DialogDescription>Natural cotton shell.</DialogDescription>\n    <DialogClose asChild><Button>Close</Button></DialogClose>\n  </DialogContent>\n</Dialog>" },
]
