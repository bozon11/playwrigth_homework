// Написать смоук API тест на логин
//   - создать и проверить схему
//   - проверить статус
//   - проверить наличие токена в хедерах

import { test, expect } from "@playwright/test";
import { STATUS_CODES } from "data/statusCodes";
import { credentials } from "config/env";
import { apiConfig } from "config/apiConfig";
import { loginResponseSchema } from "data/schemas/loginResponseSchema";
import { validateResponse } from "utils/validateResponse.utils";

const { baseURL, endpoints } = apiConfig;

test.describe("[API] [Sales Portal] [Login]", () => {
  test("Login with valid credentials", async ({ request }) => {
    const response = await request.post(baseURL + endpoints.login, {
      data: credentials,
      headers: {
        "content-type": "application/json",
      },
    });

    const responseBody = await response.json();

    expect.soft(response.status()).toBe(STATUS_CODES.OK);

    //Check schema
    await validateResponse(response, {
      status: STATUS_CODES.OK,
      schema: loginResponseSchema,
      IsSuccess: true,
      ErrorMessage: null,
    });

    const token = response.headers()["authorization"];
    expect(token).toBeTruthy();
  });
});
