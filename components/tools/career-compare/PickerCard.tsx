import type { CareerCompareItem } from "@/lib/career-compare-data";

import { IconBriefcase } from "./icons";

export default function PickerCard({
  label,
  fieldValue,
  jobValue,
  fields,
  jobs,
  onFieldChange,
  onJobChange,
}: {
  label: string;
  fieldValue: string;
  jobValue: string;
  fields: string[];
  jobs: CareerCompareItem[];
  onFieldChange: (value: string) => void;
  onJobChange: (value: string) => void;
}) {
  return (
    <div className="ci-picker-card">
      <div className="ci-picker-title">
        <span className="ci-card-icon">
          <IconBriefcase />
        </span>
        <b>{label}</b>
      </div>

      <label>
        <span>Lĩnh vực</span>
        <select
          value={fieldValue}
          onChange={(event) => onFieldChange(event.target.value)}
        >
          <option value="">Chọn lĩnh vực</option>
          {fields.map((field) => (
            <option key={field} value={field}>
              {field}
            </option>
          ))}
        </select>
      </label>

      <label>
        <span>Nghề</span>
        <select
          value={jobValue}
          disabled={!fieldValue}
          onChange={(event) => onJobChange(event.target.value)}
        >
          <option value="">Chọn nghề</option>
          {jobs.map((job) => (
            <option key={job.slug} value={job.slug}>
              {job.title}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
