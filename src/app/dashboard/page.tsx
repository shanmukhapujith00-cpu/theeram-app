import { AnalyticsDashboard } from './components/AnalyticsDashboard';
import { BookingsOverview } from './components/BookingsOverview';
import { RecentTrips } from './components/RecentTrips';

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col">
        <h1 className="text-2xl font-bold tracking-tight">Welcome Back!</h1>
        <p className="text-muted-foreground">
          Here's a summary of your travel activity.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <AnalyticsDashboard />
        </div>
        <div className="lg:col-span-1">
          <BookingsOverview />
        </div>
      </div>

      <div>
        <RecentTrips />
      </div>
    </div>
  );
}
