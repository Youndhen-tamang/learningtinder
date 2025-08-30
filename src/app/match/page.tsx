import Card from "@/components/Card";


const people = [
  {
    name: "Adam Smith",
    age: 21,
    bio: `Passionate learner who loves exploring new ideas, AI, and design. 
Looking to connect with curious minds and share knowledge.`,
    skillsOffered: ["JavaScript", "React", "UI/UX Design"],
    skillsNeeded: ["Machine Learning", "Data Science", "TypeScript"],
    image: "/images/1.png",
  },
  {
    name: "Emily Johnson",
    age: 24,
    bio: `Creative designer with a love for visual storytelling. 
Interested in improving UX and exploring front-end development.`,
    skillsOffered: ["Figma", "Photoshop", "Illustrator"],
    skillsNeeded: ["React", "Next.js", "Motion Design"],
    image: "/images/2.png",
  },
  {
    name: "Michael Brown",
    age: 28,
    bio: `Full-stack developer passionate about building scalable web apps. 
Enjoys mentoring and learning new technologies.`,
    skillsOffered: ["Node.js", "Express", "MongoDB"],
    skillsNeeded: ["TypeScript", "GraphQL", "Docker"],
    image: "/images/3.png",
  },
  {
    name: "Sophia Davis",
    age: 22,
    bio: `Aspiring data scientist interested in AI and predictive analytics. 
Loves solving real-world problems using data.`,
    skillsOffered: ["Python", "Pandas", "Machine Learning"],
    skillsNeeded: ["Deep Learning", "Data Visualization", "SQL"],
    image: "/images/4.png",
  },
  {
    name: "James Wilson",
    age: 26,
    bio: `Tech enthusiast and software engineer who enjoys building web and mobile apps. 
Keen on improving coding skills and exploring new frameworks.`,
    skillsOffered: ["React Native", "JavaScript", "CSS"],
    skillsNeeded: ["Next.js", "TypeScript", "GraphQL"],
    image: "/images/5.png",
  },
];

export default function Match(){

  return (
    <div className="px-32">
      <h1 className="text-6xl mt-12 mb-10 text-center font-semibold" >Match With Knowledge That Sticks.</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {
  people.map((item, index) => (
    <Card
      key={index}
      name={item.name}
      age={item.age}
      bio={item.bio}
      skillsNeeded={[...item.skillsNeeded]}
      skillsOffered={[...item.skillsOffered]}
      image={item.image}
    />
  ))
} 
      </div>
     
    </div>
  )
}