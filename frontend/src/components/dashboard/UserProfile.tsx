import { UserButton } from "@clerk/nextjs";

interface UserProfileProps {
  user:
    | {
        firstName?: string | null;
        lastName?: string | null;
        emailAddresses: Array<{ emailAddress: string }>;
      }
    | null
    | undefined;
}

export const UserProfile = ({ user }: UserProfileProps) => (
  <div className="p-4 border-t border-gray-200 flex items-center gap-3">
    <UserButton
      appearance={{
        elements: {
          userButtonAvatarBox:
            "w-12 h-12 rounded-full border-2 border-blue-600",
        },
      }}
    />
    <div className="flex-1 min-w-0">
      <p className="text-sm font-semibold text-gray-800 truncate">
        {user?.firstName} {user?.lastName}
      </p>
      <p className="text-xs text-gray-500 truncate">
        {user?.emailAddresses[0]?.emailAddress}
      </p>
    </div>
  </div>
);
