import { Button } from "../ui/button";

export default function ReadyToTalk() {
  return (
    <section className="w-full bg-[#000814] text-white py-12 rounded-md flex flex-col items-center px-6 text-center">
      {/* Heading */}
      <h2 className="text-3xl md:text-4xl font-bold mb-6">
        Ready to Elevate Your Style?
      </h2>

      {/* Description */}
      <p className="text-lg md:text-xl max-w-2xl mb-8 text-blue-100">
        Discover the latest trends, shop exclusive collections, and redefine your
        fashion with our premium products designed just for you.
      </p>

     <Button className={"bg-yellow-700 text-white text-lg p-6"}>Start Your Journey</Button>
    </section>
  );
}
