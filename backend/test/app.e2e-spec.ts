import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from './../src/app.module';

describe('Authentication (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app?.close();
  });

  it('rejects unauthenticated access to users', async () => {
    await request(app.getHttpServer()).get('/users').expect(401);
  });

  it('registers a user, rejects invalid credentials and permits authenticated access', async () => {
    const email = 'local-e2e@example.test';
    const password = 'LocalTestPassword123!';
    const registration = await request(app.getHttpServer()).post('/users')
      .send({ name: 'Test User', email, password, role: 'cliente' }).expect(201);
    expect(registration.body).not.toHaveProperty('password');
    await request(app.getHttpServer()).post('/auth/login')
      .send({ email, password: 'incorrect' }).expect(401);
    const login = await request(app.getHttpServer()).post('/auth/login')
      .send({ email, password }).expect(201);
    expect(login.body.access_token).toEqual(expect.any(String));
    await request(app.getHttpServer()).get('/users')
      .set('Authorization', 'Bearer ' + login.body.access_token).expect(200);
  });
});
