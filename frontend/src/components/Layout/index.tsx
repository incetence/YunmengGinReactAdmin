import { Sidebar } from '../Sidebar';
import { Header } from '../Header';
import { AnimatedOutlet } from '../AnimatedOutlet';

export function Layout() {
  return (
    <div className="flex h-screen w-screen overflow-hidden bg-ink-50">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Header />
        <main className="flex-1 overflow-y-auto ruyi-scrollbar p-6">
          <AnimatedOutlet />
        </main>
      </div>
    </div>
  );
}
