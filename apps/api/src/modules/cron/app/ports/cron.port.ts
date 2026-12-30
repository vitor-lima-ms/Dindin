export interface ICronPort {
  deleteUnverifiedUsers(): Promise<void>;
}

export const CRON_PORT = Symbol('CRON_PORT');
