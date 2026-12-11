import {
  useId,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from 'react';
import './Form.css';

interface FieldMeta {
  label: string;
  hint?: ReactNode;
  error?: string;
}

interface FieldProps extends FieldMeta {
  id: string;
  children: ReactNode;
}

/** Etiket + ipucu + hata sarmalayıcısı. Çocuk kontrol `id` ve `aria-describedby` almalıdır. */
export function Field({ id, label, hint, error, children }: FieldProps) {
  return (
    <div className="ui-field">
      <label className="ui-field__label" htmlFor={id}>
        {label}
      </label>
      {hint && (
        <p className="ui-field__hint" id={`${id}-hint`}>
          {hint}
        </p>
      )}
      {children}
      {error && (
        <p className="ui-field__error" id={`${id}-error`} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

function describedBy(id: string, meta: { hint?: ReactNode; error?: string }) {
  const ids = [meta.hint && `${id}-hint`, meta.error && `${id}-error`].filter(Boolean).join(' ');
  return ids || undefined;
}

export interface InputProps extends FieldMeta, Omit<InputHTMLAttributes<HTMLInputElement>, 'id'> {
  id?: string;
}

export function Input({ id, label, hint, error, className, ...rest }: InputProps) {
  const auto = useId();
  const fid = id ?? auto;
  return (
    <Field id={fid} label={label} hint={hint} error={error}>
      <input
        id={fid}
        className={['ui-control', className].filter(Boolean).join(' ')}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(fid, { hint, error })}
        {...rest}
      />
    </Field>
  );
}

export interface TextareaProps extends FieldMeta, Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'id'> {
  id?: string;
}

export function Textarea({ id, label, hint, error, className, ...rest }: TextareaProps) {
  const auto = useId();
  const fid = id ?? auto;
  return (
    <Field id={fid} label={label} hint={hint} error={error}>
      <textarea
        id={fid}
        className={['ui-control', 'ui-control--area', className].filter(Boolean).join(' ')}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(fid, { hint, error })}
        {...rest}
      />
    </Field>
  );
}

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps extends FieldMeta, Omit<SelectHTMLAttributes<HTMLSelectElement>, 'id' | 'children'> {
  id?: string;
  options: SelectOption[];
  placeholder?: string;
}

export function Select({ id, label, hint, error, options, placeholder, className, ...rest }: SelectProps) {
  const auto = useId();
  const fid = id ?? auto;
  return (
    <Field id={fid} label={label} hint={hint} error={error}>
      <select
        id={fid}
        className={['ui-control', className].filter(Boolean).join(' ')}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(fid, { hint, error })}
        {...rest}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </Field>
  );
}

interface ChoiceProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'id'> {
  id?: string;
  label: ReactNode;
  description?: ReactNode;
}

function Choice({ type, id, label, description, className, ...rest }: ChoiceProps & { type: 'checkbox' | 'radio' }) {
  const auto = useId();
  const fid = id ?? auto;
  return (
    <div className={['ui-choice', className].filter(Boolean).join(' ')}>
      <input
        id={fid}
        type={type}
        className="ui-choice__input"
        aria-describedby={description ? `${fid}-desc` : undefined}
        {...rest}
      />
      <label htmlFor={fid} className="ui-choice__label">
        {label}
        {description && (
          <span className="ui-choice__desc" id={`${fid}-desc`}>
            {description}
          </span>
        )}
      </label>
    </div>
  );
}

export function Checkbox(props: ChoiceProps) {
  return <Choice type="checkbox" {...props} />;
}

export function Radio(props: ChoiceProps) {
  return <Choice type="radio" {...props} />;
}

/** Radyo grubu için fieldset + legend sarmalayıcısı. */
export function RadioGroup({ legend, children }: { legend: ReactNode; children: ReactNode }) {
  return (
    <fieldset className="ui-fieldset">
      <legend className="ui-fieldset__legend">{legend}</legend>
      <div className="ui-fieldset__items">{children}</div>
    </fieldset>
  );
}
