"use client";

import { Controller, useFormContext } from "react-hook-form";
import { Country, type ICountry } from "country-state-city";
import { cn } from "@utils";
import { CustomLabel } from "../custom-label";

interface CountrySelectProps {
  name?: string;
  label?: string;
  required?: boolean;
  disabled?: boolean;
  placeholder?: string;
  onChangeHandler?: (value: ICountry | null) => void;
}

const controlBase =
  "w-full rounded-lg border border-divider bg-surface px-3 py-2 text-[1.4rem] text-foreground transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-gold-400 disabled:opacity-50 disabled:pointer-events-none";
const controlError = "border-error focus:border-error focus:ring-oxblood-300";

export default function CountrySelect({
  name = "country",
  label = "Country",
  required = true,
  disabled = false,
  placeholder = "Select Country",
  onChangeHandler,
}: CountrySelectProps) {
  const { control } = useFormContext();
  const countries = Country.getAllCountries();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => {
        const selected = field.value as ICountry | null;
        return (
          <div className="flex w-full flex-col gap-1.5">
            {label && (
              <CustomLabel label={label} required={required} error={error} />
            )}
            <select
              disabled={disabled}
              value={selected?.isoCode ?? ""}
              onChange={(e) => {
                const next =
                  countries.find((c) => c.isoCode === e.target.value) ?? null;
                field.onChange(next);
                onChangeHandler?.(next);
              }}
              onBlur={field.onBlur}
              name={field.name}
              ref={field.ref}
              className={cn(controlBase, error && controlError)}
            >
              <option value="">{placeholder}</option>
              {countries.map((c) => (
                <option key={c.isoCode} value={c.isoCode}>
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
