import Image from "next/image";
import BookEvent from "./BookEvent";

interface EventDetailsProps {
  title: string;
  image: string;
  location: string;
  date: string;
  time: string;
  description: string;
  tags: string[];
  organizer: string;
  overview: string;
  audience: string;
  mode: "online" | "offline" | "hybrid" | string;
  agenda: string[];
}

const EventDetailItem = ({
  icon,
  alt,
  label,
}: {
  icon: string;
  alt: string;
  label: string;
}) => (
  <div className="flex gap-2">
    <Image src={icon} alt={alt} width={17} height={17} />
    <p>{label}</p>
  </div>
);

const EventAgenda = ({ agendaItems }: { agendaItems: string[] }) => (
  <div className="flex flex-col gap-2">
    <h2 className="text-2xl pt-6">Agenda</h2>
    <ul>
      {agendaItems.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  </div>
);

const EventTags = ({ tags }: { tags: string[] }) => (
  <div className="flex flex-row gap-1.5 flex-wrap">
    {tags.map((tag) => (
      <div className="px-2 py-1 backdrop-blur-md border rounded-lg" key={tag}>
        {tag}
      </div>
    ))}
  </div>
);

const EventDetails = ({
  title,
  description,
  image,
  overview,
  date,
  time,
  location,
  mode,
  agenda,
  audience,
  tags,
  organizer,
}: EventDetailsProps) => {
  return (
    <div className="flex flex-wrap p-4 md:p-20 md:flex md:flex-wrap grow">
      <section className="w-202.75">
        <h1 className="text-2xl md:text-5xl">{title}</h1>
        <p className="text-sm md:text-xl my-6">{description}</p>
        <Image
          className="w-202.5 rounded-xl h-114.25 object-cover"
          src={image}
          alt="arrow"
          width={810}
          height={500}
        ></Image>
        <h2 className="text-2xl pt-6">Overview</h2>
        <p className="text-lg">{overview}</p>
        <section className="flex-col-gap-2">
          <h2 className="text-2xl pt-6 ">Event Details</h2>
          <EventDetailItem
            icon="/icons/calendar.svg"
            alt="calendar"
            label={date}
          />
          <EventDetailItem icon="/icons/clock.svg" alt="clock" label={time} />
          <EventDetailItem icon="/icons/pin.svg" alt="pin" label={location} />
          <EventDetailItem icon="/icons/mode.svg" alt="mode" label={mode} />
          <EventDetailItem
            icon="/icons/audience.svg"
            alt="audience"
            label={audience}
          />
          <EventAgenda agendaItems={agenda} />
          <h2 className="text-2xl pt-6">About the Organizer</h2>
          <p className="text-lg mb-6">{organizer}</p>
          <EventTags tags={tags} />
        </section>
      </section>
      <aside className=" border rounded-xl bg-white/10 h-fit ml-14"> <BookEvent /></aside>
    </div>
  );
};

export default EventDetails;
