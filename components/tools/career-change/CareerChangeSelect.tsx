"use client";

import { useId } from "react";

type Option = { value: string | number; label: string };

type Props = {
  label: string;
  value: string | number;
  placeholder: string;
  options: Option[];
  disabled?: boolean;
  onChange: (value: string) => void;
};

export default function CareerChangeSelect({ label, value, placeholder, options, disabled, onChange }: Props) {
  const id = useId();
  return (
    <label className={`ci-field${disabled ? " is-disabled" : ""}${value !== "" ? " is-selected" : " is-empty"}`} htmlFor={id}>
      <span>{label}</span>
      <select id={id} value={String(value)} disabled={disabled} onChange={(event) => onChange(event.target.value)}>
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </select>
    </label>
  );
}
