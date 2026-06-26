import { CloseIcon, MinusIcon, PlusIcon, Access } from './icons';

const icons = {
  close: CloseIcon,
  plus: PlusIcon,
  minus: MinusIcon,
  access: Access,
};

export const Icon = ({ name, className, size, ...props }) => {
  const IconComponent = icons[name];

  if (!IconComponent) {
    console.warn(`Иконка ${name} не найдена`);
    return null;
  }

  return <IconComponent className={className} size={size} {...props} />;
};
