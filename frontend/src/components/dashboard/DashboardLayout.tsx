interface DashboardLayoutProps {
  children: React.ReactNode;
}

export const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Main content area */}
      <div className="flex-1 overflow-y-auto">
        <div className="min-h-screen flex flex-col p-6">{children}</div>
      </div>
    </div>
  );
};
