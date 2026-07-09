"use client";

import React, { ReactNode, CSSProperties } from "react";
import { FormProvider as Form, UseFormReturn } from "react-hook-form";

interface IFormProviderProps {
  children: ReactNode;
  onSubmit?: React.FormEventHandler<HTMLFormElement>;
  methods: UseFormReturn<any>;
  style?: CSSProperties;
  className?: string;
}

export default function FormProvider({
  children,
  onSubmit,
  methods,
  style,
  className,
}: IFormProviderProps) {
  return (
    <Form {...methods}>
      <form style={style} className={className} onSubmit={onSubmit}>
        {children}
      </form>
    </Form>
  );
}
