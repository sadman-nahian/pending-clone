interface EventsCountProps {
  count: number;
  type: string;
}

export const EventsCount = ({ count, type }: EventsCountProps) => (
  <h2 className="text-lg font-semibold mb-2">
    You have {count} {type} event{count !== 1 && "s"}
  </h2>
);
