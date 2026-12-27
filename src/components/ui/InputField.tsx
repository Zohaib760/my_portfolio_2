import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react';
import { Icon } from './Icon';

interface BaseFieldProps {
  id: string;
  label: string;
  leadingIcon?: string;
  error?: string;
  hint?: string;
}

type TextInputFieldProps = BaseFieldProps &
  InputHTMLAttributes<HTMLInputElement> & {
    multiline?: false;
  };

type TextAreaFieldProps = BaseFieldProps &
  TextareaHTMLAttributes<HTMLTextAreaElement> & {
    multiline: true;
  };

export type InputFieldProps = TextInputFieldProps | TextAreaFieldProps;

export function InputField(props: InputFieldProps) {
  const { id, label, leadingIcon, error, hint } = props;
  const hasError = Boolean(error);
  const describedById = error ? `${id}-error` : hint ? `${id}-hint` : undefined;

  const baseFieldClasses = `w-full rounded bg-surface-highlight border ${
    hasError
      ? 'border-error focus:border-error focus:ring-2 focus:ring-error/20'
      : 'border-divider focus:border-primary focus:ring-2 focus:ring-primary/20'
  } text-on-surface placeholder:text-on-surface-variant shadow-neu-inset focus:outline-none transition-all duration-state-change ease-state-change`;

  return (
    <label htmlFor={id} className="flex flex-col gap-2">
      <span className="font-label text-label-md text-on-surface">{label}</span>

      {props.multiline ? (
        <textarea
          id={id}
          rows={props.rows ?? 4}
          aria-invalid={hasError || undefined}
          aria-describedby={describedById}
          className={`${baseFieldClasses} px-4 py-3`}
          {...(() => {
            const {
              id: _id,
              label: _label,
              leadingIcon: _icon,
              error: _err,
              hint: _hint,
              multiline: _multi,
              className: _cls,
              ...textareaRest
            } = props;
            return textareaRest;
          })()}
        />
      ) : (
        <div className="relative flex items-center">
          {leadingIcon && (
            <Icon
              name={leadingIcon}
              className="text-[18px] text-on-surface-variant absolute left-3.5 pointer-events-none"
            />
          )}
          <input
            id={id}
            aria-invalid={hasError || undefined}
            aria-describedby={describedById}
            className={`${baseFieldClasses} min-h-[44px] ${
              leadingIcon ? 'pl-10 pr-4' : 'px-4'
            } py-2.5`}
            {...(() => {
              const {
                id: _id,
                label: _label,
                leadingIcon: _icon,
                error: _err,
                hint: _hint,
                multiline: _multi,
                className: _cls,
                ...inputRest
              } = props;
              return inputRest;
            })()}
          />
        </div>
      )}

      {error ? (
        <span id={`${id}-error`} role="alert" className="font-body text-label-md text-error">
          {error}
        </span>
      ) : hint ? (
        <span id={`${id}-hint`} className="font-body text-label-md text-on-surface-variant">
          {hint}
        </span>
      ) : null}
    </label>
  );
}
