import { Test, TestingModule } from "@nestjs/testing";
import { INestApplication } from "@nestjs/common";
import request from "supertest";
import { App } from "supertest/types";
import { AppModule } from "./../src/app.module";
import User from "src/users/user.entity";
import { DataSource } from "typeorm";

describe("UserController (e2e)", () => {
  let app: INestApplication<App>; 

  const userData: Partial<User> = {
        name: "Test User",
        email: "test@example.com",
        password: "password123"
    };

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();

    // Get connection configuration
    const dataSource = app.get(DataSource);
    await dataSource.synchronize(true); // Reset DB before all tests in this module
  });

  afterAll(async () => {
    // Terminate the application
    await app.close();
  });

  it("/users/register (POST)", () => {
    return request(app.getHttpServer())
      .post("/users/register")
      .send(userData)
      .expect(201)
      .expect((response: any) => {
        expect(response.body.email).toEqual(userData.email);
        expect(response.body.name).toEqual(userData.name);
      })
  });

  it("/users/login (POST)", () => {
    const userCredentials: Partial<User> = {
        email: userData.email,
        password: userData.password
    };

    return request(app.getHttpServer())
        .post("/users/login")
        .send(userCredentials)
        .expect(200)
        .expect((response: any) => {
            expect(response.body).toHaveProperty("access_token");
        })
  });
});
