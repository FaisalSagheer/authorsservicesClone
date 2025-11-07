import Image from "next/image";

export default function AboutSection() {
  const lines = [
    "Lorem ipsum dolor, sit amet consectetur  nulla eveniet vel laudantium omnis fugit odio temporibus delectus? Facilis, asperiores.Lorem ipsum dolor, sit amet consectetur  nulla eveniet ",
    "Lorem ipsum dolor, sit amet consectetur  nulla eveniet vel laudantium omnis fugit odio temporibus delectus? Facilis, asperiores.Lorem ipsum dolor, sit amet consectetur  nulla eveniet ",
    "Lorem ipsum dolor, sit amet consectetur  nulla eveniet vel laudantium omnis fugit odio temporibus delectus? Facilis, asperiores.Lorem ipsum dolor, sit amet consectetur  nulla eveniet ",
  ];

  const goals = [
    "Customer Satisfaction",
    "Innovation",
    "Sustainability",
    "Team Collaboration",
    "Continuous Growth",
  ];

  return (
    <div className=" w-full   my-20 overflow-hidden flex items-start flex-col md:flex-row">
      {/* Left Image */}
      <div className="md:w-1/2 w-full">
        <Image
          src="/about.jpg" // Place image in /public
          alt="Company Vision"
          width={800}
          height={600}
          className="object-cover w-full h-full"
        />
      </div>

      {/* Right Content */}
      <div className="md:w-1/2 w-full flex flex-col justify-center px-8 py-2">
        <h1 className="text-4xl font-bold mb-6 text-gray-800">Our Mission</h1>

        <div className="space-y-3 mb-10">
          {lines.map((line, index) => (
            <p key={index} className="text-gray-600 text-lg">
              {line}
            </p>
          ))}
        </div>

        <h2 className="text-2xl font-semibold mb-4 text-yellow-600  ">Goals</h2>

        <div className="flex flex-wrap gap-4">
          {goals.map((goal, index) => (
            <div
              key={index}
              className="flex-1 min-w-[45%]  text-start hover:shadow-md transition flex gap-1 items-center"
            >
              <span className="w-2 h-2 bg-yellow-600 rounded-full "></span>
              {goal}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
