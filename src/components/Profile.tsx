"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useEffect } from "react";
import { useSession } from "next-auth/react";
import UpdateProfile from "@/lib/data/update";
export default function Profile() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [bio, setBio] = useState("");
  const [skillsNeeded, setSkillsNeeded] = useState([""]);
  const [skillsOffered, setSkillsOffered] = useState([""]);
  const [location, setLocation] = useState("");
  const [profileImage, setProfileImage] = useState();
  const [error, setError] = useState("");


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const res = await UpdateProfile({
      username,
      bio,
      location,
      skillsOffered,
      skillsNeeded,
    });
    if(res.success){
      alert("Successfully Updated")
    }else{
      alert( res.message || "Something went wrong " );
    }
  };
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  if (status === "loading") {
    return <p>Loading...</p>;
  }

  if (!session) return null;

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <form onSubmit={handleSubmit}>
        <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-2xl p-8">
          <h1 className="text-2xl font-bold text-gray-800 mb-6">
            Edit Profile
          </h1>

          {/* Username & Image Upload */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-gray-600 font-medium mb-2">
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your username"
                className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-black text-black"
              />
            </div>

            <div>
              <label className="block text-gray-600 font-medium mb-2">
                Profile Image
              </label>
              {image && (
                <img
                  src={URL.createObjectURL(image)}
                  alt="Profile preview"
                  className="w-24 h-24 rounded-full object-cover"
                />
              )}
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0] || null;
                  setImage(file);
                }}
                className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-black text-black"
              />
            </div>
          </div>

          {/* Skills */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-gray-600 font-medium mb-2">
                Skills Offered
              </label>
              <input
                type="text"
                value={skillsOffered[0]}
                onChange={(e) => setSkillsOffered([e.target.value])}
                placeholder="e.g. Web Development, Graphic Design"
                className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-black text-black"
              />
            </div>

            <div>
              <label className="block text-gray-600 font-medium mb-2">
                Skills Needed
              </label>
              <input
                type="text"
                value={skillsNeeded[0]}
                onChange={(e) => setSkillsNeeded([e.target.value])}
                placeholder="e.g. Data Science, Public Speaking"
                className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-black text-black"
              />
            </div>
          </div>

          {/* Location */}
          <div className="mb-6">
            <label className="block text-gray-600 font-medium mb-2">
              Location
            </label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Enter your location"
              className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-black text-black"
            />
          </div>

          {/* Bio */}
          <div className="mb-6">
            <label className="block text-gray-600 font-medium mb-2">Bio</label>
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Tell us about yourself..."
              rows={4}
              className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-black text-black"
            />
          </div>

          {/* Save Button */}
          <div className="text-right">
            <button
              type="submit"
              className="bg-black text-white px-6 py-3 rounded-xl hover:bg-gray-800 transition"
            >
              Save Profile
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
