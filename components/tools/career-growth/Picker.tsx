import type { ReactNode } from "react";

import { Icon } from "./Icons";
import { pickerTitles, type PickerKey } from "./internal";

export default function Picker({
  type,
  icon,
  title,
  subtitle,
  placeholder,
  selectedText,
  disabled,
  openPicker,
  setOpenPicker,
  children,
}: {
  type: PickerKey;
  icon: string;
  title: string;
  subtitle: string;
  placeholder: string;
  selectedText?: string;
  disabled?: boolean;
  openPicker: PickerKey | null;
  setOpenPicker: (value: PickerKey | null) => void;
  children: ReactNode;
}) {
  const isOpen = openPicker === type;
  const isSelected = Boolean(selectedText);

  return (
    <div
      className={[
        "ci-picker",
        isOpen ? "is-open" : "",
        isSelected ? "is-selected" : "",
        disabled ? "is-disabled" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      data-picker={type}
    >
      <div className="ci-picker-top">
        <span className="ci-picker-icon">
          <Icon id={icon} />
        </span>
        <div>
          <b>{title}</b>
          <p>{subtitle}</p>
        </div>
        <em className="ci-status">{isSelected ? "Đã chọn" : "Chưa chọn"}</em>
      </div>

      <button
        type="button"
        className="ci-select-trigger"
        disabled={disabled}
        onClick={(event) => {
          event.stopPropagation();
          if (disabled) return;
          setOpenPicker(isOpen ? null : type);
        }}
      >
        <span>{selectedText || placeholder}</span>
        <Icon id="ci-icon-chevron" />
      </button>

      <div className="ci-dropdown" id={`dropdown-${type}`}>
        <div className="ci-dropdown-title">{pickerTitles[type]}</div>
        <div className="ci-separator" />
        <div className="ci-options">{children}</div>
      </div>
    </div>
  );
}

