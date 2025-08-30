export interface RegisterPayload {
  username: string;
  password: string;
  email: string;
}

export async function Register({ username, email, password }: RegisterPayload) {
  try {
    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, username, password }),
    });

    return await res.json(); 
  } catch (error) {
    console.error("Register error:", error);
    return { success: false, message: "Something went wrong." };
  }
}
