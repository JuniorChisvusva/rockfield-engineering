import type { ReactNode } from "react";

interface FormFieldProps {
  label: string;
  id: string;
  error?: string;
  hint?: string;
  required?: boolean;
  children: ReactNode;
}

export default function FormField({
  label,
  id,
  error,
  hint,
  required,
  children,
}: FormFieldProps) {
  return (
    <div className="text-xs font-medium text-slate-400">
      <label htmlFor={id} className="flex items-center gap-1">
        {label}
        {required && <span className="text-red-400" aria-hidden="true">*</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-red-400" role="alert">
          {error}
        </p>
      )}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-slate-500">
          {hint}
        </p>
      )}
    </div>
  );
}
