import EventButton from "@/components/EventButton";
import EventCard from "@/components/EventCard";
import {events} from "@/lib/constants";
const Home = () => {
  return (
    <section>
      <h1 className="text-center">
        The Hub for Every Dev <br /> Event You Can&apos;t Miss
      </h1>
      <p className="text-center mt-5">
        Hackathons, Meetups, and Conferences, All in One Place
      </p>
      <EventButton />

      <div className="mt-20 space-y-7">
        <h3>Featured Events</h3>

        <ul className="events">
          {events.map((event) => (
            <EventCard key={event.title} {...event} />
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Home;
