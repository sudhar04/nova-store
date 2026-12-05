const BASE_URL = "http://localhost:5000";

async function request(
  title: string,
  url: string,
  options?: RequestInit
) {
  console.log(`\n========== ${title} ==========`);

  const response = await fetch(url, options);
  const data = await response.json();

  console.log("Status:", response.status);
  console.log(JSON.stringify(data, null, 2));

  return { response, data };
}

async function runOrderTests() {
  // Login with the test account created earlier.
  const login = await request(
    "LOGIN",
    `${BASE_URL}/api/auth/login`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: "test1796499923405@example.com",
        password: "Test12345",
      }),
    }
  );

  if (!login.data.token) {
    console.log(
      "\nLogin failed. Update the test email and password."
    );
    return;
  }

  const token = login.data.token;

  // Place an order using product ID 1.
  const order = await request(
    "CREATE ORDER",
    `${BASE_URL}/api/orders`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        items: [
          { productId: 1, quantity: 1 },
          { productId: 3, quantity: 2 },
        ],
        shippingAddress:
          "Test Address, Chennai, Tamil Nadu, India",
      }),
    }
  );

  if (!order.response.ok) {
    console.log("\nOrder creation failed.");
    return;
  }

  // Fetch authenticated user's order history.
  await request(
    "MY ORDERS",
    `${BASE_URL}/api/orders/my-orders`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  console.log("\nORDER API TEST COMPLETED");
}

runOrderTests().catch((error) => {
  console.error("Test failed:", error);
  process.exitCode = 1;
});
