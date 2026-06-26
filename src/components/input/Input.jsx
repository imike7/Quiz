import styles from './input.module.css';
import { classNames } from '@/utils';

export const Input = ({
  disabled = false,
  onChange,
  onFocus,
  onBlur,
  value,
  min,
  max,
  id = 'input',
  className = '',
}) => {
  return (
    <>
      <input
        id={id}
        className={classNames(styles.input, className, 'h2')}
        value={value}
        type="text"
        min={min}
        max={max}
        onChange={onChange}
        onFocus={onFocus}
        onBlur={onBlur}
        autoComplete="off"
        disabled={disabled}
        inputMode="numeric"
        pattern="\d*"
      ></input>
    </>
  );
};
