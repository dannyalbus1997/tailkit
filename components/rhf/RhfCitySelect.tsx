"use client";

import { Controller, useWatch, useFormContext } from "react-hook-form";
import { City, type ICountry, type IState, type ICity } from "country-state-city";
import { cn } from "@utils";
import { CustomLabel } from "../custom-label";

interface CitySelectProps {
  name?: string;
  label?: string;
  countryFieldName?: string;
  stateFieldName?: string;
  required?: boolean;
  disabled?: boolean;
  placeholder?: string;
  onChangeHandler?: (value: ICity | null) => void;
}

const controlBase =
  "w-full rounded-lg border border-divider bg-surface px-3 py-2 text-[1.4rem] text-foreground transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-gold-400 disabled:opacity-50 disabled:pointer-events-none";
const controlError = "border-error focus:border-error focus:ring-oxblood-300";

export default function CitySelect({
  name = "city",
  label = "City",
  countryFieldName = "country",
  stateFieldName = "state",
  required = true,
  disabled = false,
  placeholder = "Select City",
  onChangeHandler,
}: CitySelectProps) {
  const { control } = useFormContext();
  const selectedCountry = useWatch({ control, name: countryFieldName }) as
    | ICountry
    | undefined;
  const selectedState = useWatch({ control, name: stateFieldName }) as
    | IState
    | undefined;
  const cities =
    selectedCountry && selectedState
      ? City.getCitiesOfState(selectedCountry.isoCode, selectedState.isoCode)
      : [];

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => {
        const selected = field.value as ICity | null;
        return (
          <div className="flex w-full flex-col gap-1.5">
            {label && (
              <CustomLabel label={label} required={required} error={error} />
            )}
            <select
              disabled={disabled || !selectedState}
              value={selected?.name ?? ""}
              onChange={(e) => {
                const next =
                  cities.find((c) => c.name === e.target.value) ?? null;
                field.onChange(next);
                onChangeHandler?.(next);
              }}
              onBlur={field.onBlur}
              name={field.name}
              ref={field.ref}
              className={cn(controlBase, error && controlError)}
            >
              <option value="">{placeholder}</option>
              {cities.map((c, i) => (
                <option key={`${c.name}-${i}`} value={c.name}>
                  {c.name}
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
