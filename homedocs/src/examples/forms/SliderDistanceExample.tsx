import { createModel } from "cx/data";
import { bind, LabelsLeftLayout, tpl } from "cx/ui";
import { LabeledContainer, Slider } from "cx/widgets";

// @model
interface Model {
  from: number;
  to: number;
}

const m = createModel<Model>();
// @model-end

// @index
export default (
  <LabelsLeftLayout>
    <Slider
      label="Range"
      from={bind(m.from, 30)}
      to={bind(m.to, 60)}
      step={1}
      minDistance={10}
      maxDistance={50}
    />
    <LabeledContainer label="Selected">
      <span text={tpl(m.from, m.to, "{0} - {1}")} />
    </LabeledContainer>
  </LabelsLeftLayout>
);
// @index-end
