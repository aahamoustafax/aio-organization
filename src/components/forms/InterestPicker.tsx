"use client";
import { useEffect, useRef } from "react";
import { activityIcons, VolunteerIcon } from "../sections/VolunteerIcon";

export function InterestPicker({
  values,
  labels,
  selected,
  editing,
  title,
}: {
  values: string[];
  labels: string[];
  selected: string;
  editing: boolean;
  title: string;
}) {
  const ref = useRef<HTMLFieldSetElement>(null);
  useEffect(() => {
    if (editing) return;
    const match = location.hash.match(/^#activity-(\d+)$/);
    if (!match) return;
    const input = ref.current?.querySelector<HTMLInputElement>(
      "#activity-" + Number(match[1]) + " input",
    );
    if (input) input.checked = true;
  }, [editing]);
  return (
    <fieldset ref={ref} className="bank-checks interest-picker" data-multiple="required">
      <legend>{title}</legend>
      {values.map((v, i) => (
        <label id={editing ? undefined : "activity-" + (i + 1)} key={v}>
          <VolunteerIcon name={activityIcons[i]!} />
          <span>{labels[i]}</span>
          <input
            type="checkbox"
            name="interests"
            value={v}
            defaultChecked={selected.split(" · ").includes(v)}
          />
        </label>
      ))}
    </fieldset>
  );
}
