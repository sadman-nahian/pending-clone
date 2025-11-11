// used to type events across pages

export interface Event {
  host_id: string;
  event_id: string;
  event_name: string;
  event_times: string[];
  event_location: string;
  event_status: string | null;
}

export interface ResponseEntry {
  guest_name: string;
  guest_email: string;
  event_id: string;
  guest_response: string;
  vip_flag: number;
}

export interface EventCardProps {
  event: Event & {
    recommendedTime?: string;
    responseCount?: number;
  };
  onDelete: (eventId: string) => void;
  onCopyLink: (eventLink: string) => void;
  baseUrl: string;
  recommendedTime?: string;
}
