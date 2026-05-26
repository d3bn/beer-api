import { setSeederFactory } from 'typeorm-extension';
import * as bcrypt from 'bcrypt';
import { User, UserRole } from '../../entities/user.entity';

export const UserFactory = setSeederFactory(User, async (faker) => {
  const user = new User();
  user.firstName = faker.person.firstName();
  user.lastName = faker.person.lastName();
  user.email = faker.internet.email().toLowerCase();
  user.password = await bcrypt.hash('password123', 10);
  user.role = UserRole.USER;
  user.isActive = true;
  return user;
});
