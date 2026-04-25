import { useState } from "react";

export const useDialog = <T>() => {
  const [dialog, setDialog] = useState<{
    open: boolean;
    data: T | null;
  }>({
    open: false,
    data: null,
  });

  const showDialog = (data: T | null = null) => {
    setDialog({
      open: true,
      data,
    });
  };

  const hideDialog = () => {
    setDialog((prev) => ({ ...prev, open: false }));
    setTimeout(() => {
      setDialog({ open: false, data: null });
    }, 300);
  };

  return {
    open: dialog.open,
    data: dialog.data,
    showDialog,
    hideDialog,
  };
};
