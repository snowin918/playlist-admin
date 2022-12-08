export type ErrorMessageProps = {
  inline?: boolean;
  children: React.ReactNode;
};

export const ErrorMessage: React.FC<ErrorMessageProps> = ({
  inline = false,
  children,
}) => {
  if (inline) {
    return (
      <div className="shrink-0 pl-1 text-sm text-red-500 whitespace-nowrap">
        {children}
      </div>
    );
  }
  return <div className="pl-1 text-red-500">{children}</div>;
};
