import dotenv from "dotenv";

dotenv.config();

const BASE_URL = "http://localhost:5000";

async function testAPI(
  title: string,
  url: string,
  options?: RequestInit
): Promise<any> {
  console.log(`\n========== ${title} ==========`);

  try {
    const response = await fetch(url, options);
    const text = await response.text();

    let data: any;

    try {
      data = JSON.parse(text);
    } catch {
      data = text;
    }

    console.log("Status:", response.status);
    console.log("Response:", JSON.stringify(data, null, 2));

    if (!response.ok) {
      console.log("RESULT: FAILED");
      return null;
    }

    console.log("RESULT: SUCCESS");
    return data;
  } catch (error) {
    console.error("Connection error:", error);
    console.log("RESULT: FAILED");
    return null;
  }
}

async function runTests(): Promise<void> {
  console.log("NOVA STORE API TEST STARTED");

  // 1. Test Products API
  const products = await testAPI(
    "PRODUCTS API",
    `${BASE_URL}/api/products`
  );

  // 2. Register a new test customer
  const uniqueEmail = `test${Date.now()}@example.com`;

  const registration = await testAPI(
    "USER REGISTRATION API",
    `${BASE_URL}/api/auth/register`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: "Test Customer",
        email: uniqueEmail,
        password: "Test12345",
      }),
    }
  );

  // 3. Login using the registered customer
  const login = await testAPI(
    "USER LOGIN API",
    `${BASE_URL}/api/auth/login`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: uniqueEmail,
        password: "Test12345",
      }),
    }
  );

  // 4. Test protected profile API
  const token = login?.token;

  if (token) {
    await testAPI(
      "PROTECTED USER PROFILE API",
      `${BASE_URL}/api/auth/me`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
  } else {
    console.log("\nPROFILE API SKIPPED: Login did not return a token.");
  }

  console.log("\n========== TEST SUMMARY ==========");
  console.log(
    "Products API:",
    products?.success ? "PASSED" : "FAILED"
  );
  console.log(
    "Registration API:",
    registration?.success ? "PASSED" : "FAILED"
  );
  console.log(
    "Login API:",
    login?.success ? "PASSED" : "FAILED"
  );
  console.log(
    "Profile API:",
    token ? "CHECK RESPONSE ABOVE" : "NOT TESTED"
  );

  console.log("\nNOVA STORE API TEST COMPLETED");
}

runTests().catch((error) => {
  console.error("Test execution error:", error);
  process.exitCode = 1;
});
