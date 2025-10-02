import { expect, test, describe } from 'bun:test';

describe("GET - /", () => {
  test('success', async () => {
    const response = await fetch(`${process.env.HOST}/`, { method: 'GET' });
    const data = await response.json();
    expect(data).toEqual({ statusCode: 200, message: "Hello world" });
  })
})