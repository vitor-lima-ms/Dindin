import { faker } from '@faker-js/faker';

interface IRandomEmailVerification {
  id: string;
  userId?: string;
  verificationToken: string;
  createdAt: Date;
  verifiedAt?: Date;
}

function createdRandomEmailVerification(): IRandomEmailVerification {
  return {
    createdAt: faker.date.past({ refDate: new Date() }),
    id: faker.string.uuid({ version: 7 }),
    // Setar no seed.ts
    userId: undefined,
    verificationToken: faker.string.uuid({ version: 7 }),
    // Setar no seed.ts
    verifiedAt: undefined,
  };
}
export const emailVerificationsSeed = {
  emailVerifications: faker.helpers.multiple(createdRandomEmailVerification, { count: 50 }),
  fileName: import.meta.filename,
};
