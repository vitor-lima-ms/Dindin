export interface ICronPort {
  deleteOrphansProfilePhotos(): Promise<void>;
  deleteUnverifiedUsers(): Promise<void>;
}

export const CRON_PORT = Symbol('CRON_PORT');
