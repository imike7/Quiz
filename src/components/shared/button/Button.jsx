import { useQuiz } from '@/context';
import { Icon, Loader } from '@/components';
import { classNames } from '@/utils';
import { VARIANTS } from '@/constants';
import styles from './button.module.css';

export const Button = ({
  className = '',
  type = 'button',
  /**
   * VARIANTS.TEXT | VARIANTS.IMAGE
   */
  variant = '',
  isDisabled = false,
  onClick,
  onKeyDown,
  title,
  ariaLabel,
  iconName = '',
  size,
  extraAttrs,
  children,
}) => {
  const { isLoading } = useQuiz();

  const variantStyles = {
    [VARIANTS.TEXT]: styles.text,
    [VARIANTS.IMAGE]: styles.image,
  };

  const isImageVariant = variant === VARIANTS.IMAGE;

  const renderContent = () => {
    if (isImageVariant) {
      return <Icon name={iconName} size={size} /> || null;
    }

    if (isLoading) {
      return <Loader />;
    }
  };

  const isButtonDisabled = isLoading || isDisabled;

  return (
    <div className={styles.wrapper}>
      <button
        className={classNames(className, styles.base, variantStyles[variant])}
        type={type}
        disabled={isButtonDisabled}
        title={title}
        aria-label={ariaLabel}
        onClick={onClick}
        onKeyDown={onKeyDown}
        {...extraAttrs}
      >
        {renderContent()}
        {!isLoading && children}
      </button>

      {!isImageVariant && (
        <p
          className={classNames(
            styles.description,
            'hiddenOnMobile',
            isDisabled && styles.disabled
          )}
        >
          или нажми{' '}
          <span className={classNames(styles.descriptionBold, isDisabled && styles.disabled)}>
            Enter ↵
          </span>
        </p>
      )}
    </div>
  );
};
