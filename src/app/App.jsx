import { AppLayout } from '@/layouts';
import { QuizProvider } from '@/context';

export function App() {
  return (
    <QuizProvider>
      <AppLayout />
    </QuizProvider>
  );
}
