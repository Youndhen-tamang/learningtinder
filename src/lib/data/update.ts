import { RegisterPayload } from "./register";

export interface UpdateProfilePayload extends Partial<RegisterPayload> {
  bio: string;
  location: string;
  skillsOffered: string[];
  skillsNeeded: string[];
}
export default async function UpdateProfile({
  username,
  email,
  bio,
  location,
  skillsOffered,
  skillsNeeded,
}: UpdateProfilePayload) {
  try {
    const res = await fetch("/api/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username,
        email,
        bio,
        location,
        skillsOffered,
        skillsNeeded,
      }),
    });

    return await res.json();
  } catch (error) {
    console.error("Upadate error:", error);
    return { success: false, message: "Something went wrong." };
  }
}
