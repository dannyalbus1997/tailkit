"use client";

import { Controller, useWatch, useFormContext } from "react-hook-form";
import { State, type ICountry, type IState } from "country-state-city";
import { cn } from "@utils";
import { CustomLabel } from "../custom-label";

interface StateSelectProps {
  name?: string;
  label?: string;
  countryFieldName?: string;
  required?: boolean;
  disabled?: boolean;
  placeholder?: string;
  onChangeHandler?: (value: IState | null) => void;
}

const controlBase =
  "w-full rounded-lg border border-divider bg-surface px-3 py-2 text-[1.4rem] text-foreground transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-gold-400 disabled:opacity-50 disabled:pointer-events-none";
const controlError = "border-error focus:border-error focus:ring-oxblood-300";

export default function StateSelect({
  name = "state",
  label = "State",
  countryFieldName = "country",
  required = true,
  disabled = false,
  placeholder = "Select State",
  onChangeHandler,
}: StateSelectProps) {
  const { control } = useFormContext();
  const selectedCountry = useWatch({ control, name: countryFieldName }) as
    | ICountry
    | undefined;
  const states = selectedCountry
    ? State.getStatesOfCountry(selectedCountry.isoCode)
    : [];

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => {
        const selected = field.value as IState | null;
        return (
          <div className="flex w-full flex-col gap-1.5">
            {label && (
              <CustomLabel label={label} required={required} error={error} />
            )}
            <select
              disabled={disabled || !selectedCountry}
              value={selected?.isoCode ?? ""}
              onChange={(e) => {
                const next =
                  states.find((s) => s.isoCode === e.target.value) ?? null;
                field.onChange(next);
                onChangeHandler?.(next);
              }}
              onBlur={field.onBlur}
              name={field.name}
              ref={field.ref}
              className={cn(controlBase, error && controlError)}
            >
              <option value="">{placeholder}</option>
              {states.map((s) => (
                <option key={s.isoCode} value={s.isoCode}>
                  {s.name}
                </option>
              ))}
            </select>
            {error?.message && (
              <p className="text-[1.2rem] text-error">
                {String(error.message)}
              </p>
            )}
          </div>
        );
      }}
    />
  );
}
