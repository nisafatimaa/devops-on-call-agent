import { HazelApp } from '@hazeljs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const port = Number(process.env.PORT ?? 3000);
  const app = new HazelApp(AppModule);
  await app.listen(port);

  console.log(`HazelJS DevOps On-Call Agent running on http://localhost:${port}`);
  console.log(`Inspector: http://localhost:${port}/__hazel`);
  console.log(`Health: http://localhost:${port}/health`);
  console.log(`Skillgate Report: http://localhost:${port}/devops/skillgate/report`);
}

bootstrap().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
