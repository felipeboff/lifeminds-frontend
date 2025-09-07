import { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

const LayoutGuestOnly = ({ children }: Props) => {
  return <>{children}</>;
};

export default LayoutGuestOnly;
