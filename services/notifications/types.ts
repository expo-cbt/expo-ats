export interface NotificationDto {
  to: string[];
  subject: string;
  message: string;
  attachments?: string[];
  incognito?: boolean;
  channel?: NotificationChannelEnum;
  status?: NotificationStatusEnum;
}

export interface NotificationTempDto {
  notificationId: string;
}

enum NotificationChannelEnum {
  APP = "APP",
  SMS = "SMS",
  SMTP = "SMTP",
}

enum NotificationStatusEnum {
  DRAFT = "Draft",
  SENDING = "Sending",
  SENT = "Sent",
}
