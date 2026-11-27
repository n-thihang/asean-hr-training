"use client";

import { message as antdMessage, notification } from "antd";
import { MessageInstance } from "antd/es/message/interface";
import { NotificationInstance } from "antd/es/notification/interface";
import React, { PropsWithChildren } from "react";

export interface NotificationContextProps {
  message: MessageInstance;
  notify: NotificationInstance;
}

export const NotificationContext = React.createContext<NotificationContextProps>({
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  message: {} as any,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  notify: {} as any,
});

export const NotificationProvider = ({ children }: PropsWithChildren) => {
  const [message, messageContextHolder] = antdMessage.useMessage({
    duration: 1.25,
  });
  const [notify, notificationContextHolder] = notification.useNotification({
    duration: 1.25,
    showProgress: true,
  });

  return (
    <NotificationContext.Provider value={{ message, notify }}>
      {messageContextHolder}
      {notificationContextHolder}
      <>{children}</>
    </NotificationContext.Provider>
  );
};
