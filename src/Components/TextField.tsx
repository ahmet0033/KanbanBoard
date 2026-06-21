import { type ComponentPropsWithoutRef } from "react";

type BaseProps = {
  label: string;
};

type InputFieldProps = BaseProps & ComponentPropsWithoutRef<"input"> & { multiline?: false };

type TextareaFieldProps = BaseProps & ComponentPropsWithoutRef<"textarea"> & { multiline: true };

type TextFieldProps = InputFieldProps | TextareaFieldProps;

function TextField(props: TextFieldProps) {
  const { label, multiline, ...rest } = props as TextareaFieldProps;

  const labelEl = (
    <label className="mb-1.5 block text-sm font-semibold text-text-primary">
      {label}
    </label>
  );

  const inputClass =
    "w-full rounded-sm border border-border bg-surface-secondary px-4 py-2.5 text-sm text-text-primary outline-none transition placeholder:text-text-disabled focus:border-primary-400 focus:ring-2 focus:ring-primary-200";

  return (
    <div>
      {labelEl}
      {multiline ? (
        <textarea
          className={`${inputClass} resize-none`}
          {...(rest as ComponentPropsWithoutRef<"textarea">)}
        />
      ) : (
        <input
          className={inputClass}
          {...(rest as ComponentPropsWithoutRef<"input">)}
        />
      )}
    </div>
  );
}

export default TextField;
