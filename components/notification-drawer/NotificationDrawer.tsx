"use client";

import React from "react";
import { cn } from "@utils";
import { CustomDrawer } from "../custom-drawer";
import BellIcon from "../icons/BellIcons";

interface AppNotification {
  title?: string;
  message?: string;
  createdAt?: string | number | Date;
  readAt?: string | number | Date | null;
}

interface NotificationDrawerProps {
  isDrawerOpen: boolean;
  onClose?: () => void;
  appNotifications?: { data?: { notifications?: AppNotification[] } };
  isAppNotificationsLoading?: boolean;
  refetchAppNotifications?: () => void | Promise<void>;
  handleSettingsClick?: () => void | Promise<void>;
  isSettingsIcon?: boolean;
}

/** Lightweight loading / empty / content wrapper (inlined; api-request-flow not yet ported). */
const ApiRequestFlow = ({
  showLoader,
  hasNoData,
  noDataMessage,
  noDataHeight,
  children,
}: {
  showLoader?: boolean;
  hasNoData?: boolean;
  noDataMessage?: string;
  noDataHeight?: string;
  children: React.ReactNode;
}) => {
  if (showLoader) {
    return (
      <div className="flex flex-col gap-3">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="h-[64px] w-full animate-pulse rounded-[8px] bg-neutral-200"
          />
        ))}
      </div>
    );
  }

  if (hasNoData) {
    return (
      <div
        className="flex items-center justify-center text-[1.4rem] text-muted"
        style={{ height: noDataHeight }}
      >
        {noDataMessage}
      </div>
    );
  }

  return <>{children}</>;
};

const formatTimeAgo = (date?: string | number | Date): string => {
  if (!date) return "";
  const then = new Date(date).getTime();
  if (Number.isNaN(then)) return "";
  const seconds = Math.floor((Date.now() - then) / 1000);
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
};

const NotificationDrawer = (props: NotificationDrawerProps) => {
  const {
    isDrawerOpen,
    onClose,
    appNotifications,
    isAppNotificationsLoading,
    refetchAppNotifications,
    handleSettingsClick,
    isSettingsIcon = false,
  } = props;

  const notifications = appNotifications?.data?.notifications || [];
  const hasNoData = !isAppNotificationsLoading && notifications.length === 0;

  return (
    <CustomDrawer
      isDrawerOpen={isDrawerOpen}
      title={
        <span className="pt-[10px] text-[1.8rem] font-medium leading-[26px] text-muted">
          Notifications
        </span>
      }
      okText="Ok!"
      onClose={onClose}
      isOk={true}
      cancelText="Cancel"
      footer={false}
      isFooterSection={false}
      isCancelIcon={false}
      isNotificationIcon={true}
      handlerNotification={refetchAppNotifications}
      handleSettingsClick={handleSettingsClick}
      isSettingsIcon={isSettingsIcon}
    >
      <ApiRequestFlow
        showLoader={isAppNotificationsLoading}
        hasNoData={hasNoData}
        noDataMessage="No notifications available"
        noDataHeight="50vh"
      >
        {notifications.map((item, index) => {
          const isRead = !!item.readAt;
          return (
            <div
              key={index}
              className={cn(
                "mb-3 cursor-pointer rounded-[8px] px-4 py-3 transition-colors",
                isRead
                  ? "bg-surface hover:bg-[var(--action-hover)]"
                  : "bg-gold-100 hover:bg-gold-200",
              )}
            >
              <div className="flex flex-wrap items-start justify-between gap-3 sm:flex-col lg:flex-row">
                <div className="flex min-w-0 flex-1 gap-3">
                  <div className="flex flex-shrink-0 items-start pt-[2px]">
                    <BellIcon />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col gap-1">
                    <p className="m-0 text-[1.4rem] font-semibold leading-[20px] text-foreground">
                      {item?.title ?? "N/A"}
                    </p>
                    <p className="m-0 text-[1.3rem] font-normal leading-[18px] text-foreground">
                      {item.message ?? "N/A"}
                    </p>
                  </div>
                </div>
                <span className="flex-shrink-0 whitespace-nowrap pt-[2px] text-[1.2rem] font-normal leading-[16px] text-primary">
                  {formatTimeAgo(item.createdAt)}
                </span>
              </div>
            </div>
          );
        })}
      </ApiRequestFlow>
    </CustomDrawer>
  );
};

export default NotificationDrawer;
