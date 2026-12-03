import bcrypt from 'bcrypt';
import { faker } from '@faker-js/faker';

interface RandomUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  passwordHash: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date;
}

function createRandomUser(): RandomUser {
  const refDate = new Date();
  const randomInt = faker.number.int({ max: 10, min: 0 });
  const saltRounds = Number(process.env['SALT_ROUNDS']) || 5;

  return {
    createdAt: faker.date.past({ refDate }),
    deletedAt:
      randomInt % 2 === 0 ?
        faker.date.between({ from: refDate, to: new Date().setFullYear(2028) })
      : undefined,
    email: faker.internet.email(),
    firstName: faker.person.firstName(),
    id: faker.string.uuid({ version: 7 }),
    lastName: faker.person.lastName(),
    passwordHash: bcrypt.hashSync('development', saltRounds),
    updatedAt: faker.date.between({
      from: refDate,
      to: new Date().setFullYear(2027),
    }),
  };
}
export const usersSeed = {
  fileName: import.meta.filename,
  users: faker.helpers.multiple(createRandomUser, { count: 50 }),
};
