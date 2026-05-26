import { DataSource } from 'typeorm';
import { Seeder, SeederFactoryManager } from 'typeorm-extension';
import * as bcrypt from 'bcrypt';
import { User, UserRole } from '../../entities/user.entity';

export class UserSeeder implements Seeder {
  async run(
    dataSource: DataSource,
    factoryManager: SeederFactoryManager,
  ): Promise<void> {
    const usersRepository = dataSource.getRepository(User);

    // Default user — idempotent: skip if already exists
    const existing = await usersRepository.findOne({
      where: { email: 'user@booking.api' },
    });

    if (!existing) {
      const defaultUser = usersRepository.create({
        firstName: 'Default',
        lastName: 'User',
        email: 'user@booking.api',
        password: await bcrypt.hash('password123', 10),
        role: UserRole.USER,
        isActive: true,
      });
      await usersRepository.save(defaultUser);
      console.log('✅ Seeded default user: user@booking.api');
    } else {
      console.log('⏭  Default user already exists, skipping.');
    }

    // Optional: seed additional random users via factory
    const userFactory = factoryManager.get(User);
    await userFactory.saveMany(5);
    console.log('✅ Seeded 5 random users via factory');
  }
}
